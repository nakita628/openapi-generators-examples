import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const deploymentsHandler = new Hono().post(
  '/deployments/:deployment-id/chat/completions',
  describeRoute({
    summary: 'Creates a completion for the chat message',
    operationId: 'ChatCompletions_Create',
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object({
                  id: Type.String(),
                  object: Type.String(),
                  created: Type.Integer(),
                  model: Type.String(),
                  choices: Type.Array(
                    Type.Object({
                      index: Type.Optional(Type.Integer()),
                      message: Type.Optional(
                        Type.Object({
                          role: Type.Union(
                            [
                              Type.Literal('system'),
                              Type.Literal('user'),
                              Type.Literal('assistant'),
                            ],
                            { description: 'The role of the author of this message.' },
                          ),
                          content: Type.String({ description: 'The contents of the message' }),
                        }),
                      ),
                      finish_reason: Type.Optional(Type.String()),
                    }),
                  ),
                  usage: Type.Optional(
                    Type.Object({
                      prompt_tokens: Type.Integer(),
                      completion_tokens: Type.Integer(),
                      total_tokens: Type.Integer(),
                    }),
                  ),
                }),
              ),
            ),
            example: {
              id: 'chatcmpl-123',
              object: 'chat.completion',
              created: 1677652288,
              choices: [
                {
                  index: 0,
                  message: {
                    role: 'assistant',
                    content: '\n\nHello there, how may I assist you today?',
                  },
                  finish_reason: 'stop',
                },
              ],
              usage: { prompt_tokens: 9, completion_tokens: 12, total_tokens: 21 },
            },
          },
        },
      },
    },
  }),
  validator(
    'param',
    toStandardSchemaV1(
      Type.Object({
        'deployment-id': Type.String({
          description: 'Deployment id of the model which was deployed.',
        }),
      }),
    ),
  ),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        'api-version': Type.String({
          description: 'api version',
          examples: ['2023-03-15-preview'],
        }),
      }),
    ),
  ),
  validator(
    'json',
    toStandardSchemaV1(
      Type.Object({
        messages: Type.Array(
          Type.Object({
            role: Type.Union(
              [Type.Literal('system'), Type.Literal('user'), Type.Literal('assistant')],
              { description: 'The role of the author of this message.' },
            ),
            content: Type.String({ description: 'The contents of the message' }),
            name: Type.Optional(
              Type.String({ description: 'The name of the user in a multi-user chat' }),
            ),
          }),
          {
            minItems: 1,
            description: 'The messages to generate chat completions for, in the chat format.',
          },
        ),
        temperature: Type.Optional(
          Type.Union([
            Type.Number({
              minimum: 0,
              maximum: 2,
              description:
                'What sampling temperature to use, between 0 and 2. Higher values like 0.8 will make the output more random, while lower values like 0.2 will make it more focused and deterministic.\nWe generally recommend altering this or `top_p` but not both.',
              examples: [1],
              default: 1,
            }),
            Type.Null(),
          ]),
        ),
        top_p: Type.Optional(
          Type.Union([
            Type.Number({
              minimum: 0,
              maximum: 1,
              description:
                'An alternative to sampling with temperature, called nucleus sampling, where the model considers the results of the tokens with top_p probability mass. So 0.1 means only the tokens comprising the top 10% probability mass are considered.\nWe generally recommend altering this or `temperature` but not both.',
              examples: [1],
              default: 1,
            }),
            Type.Null(),
          ]),
        ),
        n: Type.Optional(
          Type.Union([
            Type.Integer({
              minimum: 1,
              maximum: 128,
              description: 'How many chat completion choices to generate for each input message.',
              examples: [1],
              default: 1,
            }),
            Type.Null(),
          ]),
        ),
        stream: Type.Optional(
          Type.Union([
            Type.Boolean({
              description:
                'If set, partial message deltas will be sent, like in ChatGPT. Tokens will be sent as data-only server-sent events as they become available, with the stream terminated by a `data: [DONE]` message.',
              default: false,
            }),
            Type.Null(),
          ]),
        ),
        stop: Type.Optional(
          Type.Union(
            [
              Type.Union([Type.String(), Type.Null()]),
              Type.Array(Type.String(), {
                minItems: 1,
                maxItems: 4,
                description: 'Array minimum size of 1 and maximum of 4',
              }),
            ],
            {
              description: 'Up to 4 sequences where the API will stop generating further tokens.',
              default: null,
            },
          ),
        ),
        max_tokens: Type.Optional(
          Type.Integer({
            description:
              'The maximum number of tokens allowed for the generated answer. By default, the number of tokens the model can return will be (4096 - prompt tokens).',
          }),
        ),
        presence_penalty: Type.Optional(
          Type.Number({
            minimum: -2,
            maximum: 2,
            description:
              "Number between -2.0 and 2.0. Positive values penalize new tokens based on whether they appear in the text so far, increasing the model's likelihood to talk about new topics.",
            default: 0,
          }),
        ),
        frequency_penalty: Type.Optional(
          Type.Number({
            minimum: -2,
            maximum: 2,
            description:
              "Number between -2.0 and 2.0. Positive values penalize new tokens based on their existing frequency in the text so far, decreasing the model's likelihood to repeat the same line verbatim.",
            default: 0,
          }),
        ),
        logit_bias: Type.Optional(
          Type.Union([
            Type.Object(
              {},
              {
                description:
                  'Modify the likelihood of specified tokens appearing in the completion. Accepts a json object that maps tokens (specified by their token ID in the tokenizer) to an associated bias value from -100 to 100. Mathematically, the bias is added to the logits generated by the model prior to sampling. The exact effect will vary per model, but values between -1 and 1 should decrease or increase likelihood of selection; values like -100 or 100 should result in a ban or exclusive selection of the relevant token.',
              },
            ),
            Type.Null(),
          ]),
        ),
        user: Type.Optional(
          Type.String({
            description:
              'A unique identifier representing your end-user, which can help Azure OpenAI to monitor and detect abuse.',
            examples: ['user-1234'],
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
