import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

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
              v.object({
                id: v.string(),
                object: v.string(),
                created: v.pipe(v.number(), v.integer()),
                model: v.string(),
                choices: v.array(
                  v.partial(
                    v.object({
                      index: v.pipe(v.number(), v.integer()),
                      message: v.object({
                        role: v.pipe(
                          v.picklist(['system', 'user', 'assistant']),
                          v.description('The role of the author of this message.'),
                        ),
                        content: v.pipe(v.string(), v.description('The contents of the message')),
                      }),
                      finish_reason: v.string(),
                    }),
                  ),
                ),
                usage: v.optional(
                  v.object({
                    prompt_tokens: v.pipe(v.number(), v.integer()),
                    completion_tokens: v.pipe(v.number(), v.integer()),
                    total_tokens: v.pipe(v.number(), v.integer()),
                  }),
                ),
              }),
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
    v.object({
      'deployment-id': v.pipe(
        v.string(),
        v.description('Deployment id of the model which was deployed.'),
      ),
    }),
  ),
  validator(
    'query',
    v.object({
      'api-version': v.pipe(
        v.string(),
        v.description('api version'),
        v.metadata({ examples: ['2023-03-15-preview'] }),
      ),
    }),
  ),
  validator(
    'json',
    v.object({
      messages: v.pipe(
        v.pipe(
          v.array(
            v.object({
              role: v.pipe(
                v.picklist(['system', 'user', 'assistant']),
                v.description('The role of the author of this message.'),
              ),
              content: v.pipe(v.string(), v.description('The contents of the message')),
              name: v.optional(
                v.pipe(v.string(), v.description('The name of the user in a multi-user chat')),
              ),
            }),
          ),
          v.minLength(1),
        ),
        v.description('The messages to generate chat completions for, in the chat format.'),
      ),
      temperature: v.pipe(
        v.optional(v.nullable(v.pipe(v.number(), v.minValue(0), v.maxValue(2))), 1),
        v.description(
          'What sampling temperature to use, between 0 and 2. Higher values like 0.8 will make the output more random, while lower values like 0.2 will make it more focused and deterministic.\nWe generally recommend altering this or `top_p` but not both.',
        ),
        v.metadata({ examples: [1] }),
      ),
      top_p: v.pipe(
        v.optional(v.nullable(v.pipe(v.number(), v.minValue(0), v.maxValue(1))), 1),
        v.description(
          'An alternative to sampling with temperature, called nucleus sampling, where the model considers the results of the tokens with top_p probability mass. So 0.1 means only the tokens comprising the top 10% probability mass are considered.\nWe generally recommend altering this or `temperature` but not both.',
        ),
        v.metadata({ examples: [1] }),
      ),
      n: v.pipe(
        v.optional(v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(128))), 1),
        v.description('How many chat completion choices to generate for each input message.'),
        v.metadata({ examples: [1] }),
      ),
      stream: v.pipe(
        v.optional(v.nullable(v.boolean()), false),
        v.description(
          'If set, partial message deltas will be sent, like in ChatGPT. Tokens will be sent as data-only server-sent events as they become available, with the stream terminated by a `data: [DONE]` message.',
        ),
      ),
      stop: v.pipe(
        v.optional(
          v.union([
            v.nullable(v.string()),
            v.pipe(
              v.pipe(v.array(v.string()), v.minLength(1), v.maxLength(4)),
              v.description('Array minimum size of 1 and maximum of 4'),
            ),
          ]),
          null,
        ),
        v.description('Up to 4 sequences where the API will stop generating further tokens.'),
      ),
      max_tokens: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'The maximum number of tokens allowed for the generated answer. By default, the number of tokens the model can return will be (4096 - prompt tokens).',
          ),
        ),
      ),
      presence_penalty: v.pipe(
        v.optional(v.pipe(v.number(), v.minValue(-2), v.maxValue(2)), 0),
        v.description(
          "Number between -2.0 and 2.0. Positive values penalize new tokens based on whether they appear in the text so far, increasing the model's likelihood to talk about new topics.",
        ),
      ),
      frequency_penalty: v.pipe(
        v.optional(v.pipe(v.number(), v.minValue(-2), v.maxValue(2)), 0),
        v.description(
          "Number between -2.0 and 2.0. Positive values penalize new tokens based on their existing frequency in the text so far, decreasing the model's likelihood to repeat the same line verbatim.",
        ),
      ),
      logit_bias: v.optional(
        v.pipe(
          v.nullable(v.object({})),
          v.description(
            'Modify the likelihood of specified tokens appearing in the completion. Accepts a json object that maps tokens (specified by their token ID in the tokenizer) to an associated bias value from -100 to 100. Mathematically, the bias is added to the logits generated by the model prior to sampling. The exact effect will vary per model, but values between -1 and 1 should decrease or increase likelihood of selection; values like -100 or 100 should result in a ban or exclusive selection of the relevant token.',
          ),
        ),
      ),
      user: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'A unique identifier representing your end-user, which can help Azure OpenAI to monitor and detect abuse.',
          ),
          v.metadata({ examples: ['user-1234'] }),
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
