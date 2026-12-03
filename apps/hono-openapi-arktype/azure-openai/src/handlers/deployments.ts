import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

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
              type({
                id: 'string',
                object: 'string',
                created: 'number.integer',
                model: 'string',
                choices: type(
                  type({
                    'index?': 'number.integer',
                    'message?': type({
                      role: type("'system' | 'user' | 'assistant'").describe(
                        'The role of the author of this message.',
                      ),
                      content: type('string').describe('The contents of the message'),
                    }),
                    'finish_reason?': 'string',
                  }),
                ).array(),
                'usage?': type({
                  prompt_tokens: 'number.integer',
                  completion_tokens: 'number.integer',
                  total_tokens: 'number.integer',
                }),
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
    type({
      'deployment-id': type('string').describe('Deployment id of the model which was deployed.'),
    }),
  ),
  validator('query', type({ 'api-version': type('string').describe('api version') })),
  validator(
    'json',
    type({
      messages: type(
        type(
          type({
            role: type("'system' | 'user' | 'assistant'").describe(
              'The role of the author of this message.',
            ),
            content: type('string').describe('The contents of the message'),
            'name?': type('string').describe('The name of the user in a multi-user chat'),
          }),
        ).array(),
      )
        .and(type('unknown[] >= 1'))
        .describe('The messages to generate chat completions for, in the chat format.'),
      'temperature?': type('number >= 0 & number <= 2 | null').describe(
        'What sampling temperature to use, between 0 and 2. Higher values like 0.8 will make the output more random, while lower values like 0.2 will make it more focused and deterministic.\nWe generally recommend altering this or `top_p` but not both.',
      ),
      'top_p?': type('number >= 0 & number <= 1 | null').describe(
        'An alternative to sampling with temperature, called nucleus sampling, where the model considers the results of the tokens with top_p probability mass. So 0.1 means only the tokens comprising the top 10% probability mass are considered.\nWe generally recommend altering this or `temperature` but not both.',
      ),
      'n?': type('number.integer >= 1 & number.integer <= 128 | null').describe(
        'How many chat completion choices to generate for each input message.',
      ),
      'stream?': type('boolean | null').describe(
        'If set, partial message deltas will be sent, like in ChatGPT. Tokens will be sent as data-only server-sent events as they become available, with the stream terminated by a `data: [DONE]` message.',
      ),
      'stop?': type('string | null')
        .or(
          type('string[]')
            .and(type('1 <= unknown[] <= 4'))
            .describe('Array minimum size of 1 and maximum of 4'),
        )
        .describe('Up to 4 sequences where the API will stop generating further tokens.'),
      'max_tokens?': type('number.integer').describe(
        'The maximum number of tokens allowed for the generated answer. By default, the number of tokens the model can return will be (4096 - prompt tokens).',
      ),
      'presence_penalty?': type('number >= -2 & number <= 2').describe(
        "Number between -2.0 and 2.0. Positive values penalize new tokens based on whether they appear in the text so far, increasing the model's likelihood to talk about new topics.",
      ),
      'frequency_penalty?': type('number >= -2 & number <= 2').describe(
        "Number between -2.0 and 2.0. Positive values penalize new tokens based on their existing frequency in the text so far, decreasing the model's likelihood to repeat the same line verbatim.",
      ),
      'logit_bias?': type(type({}))
        .or('null')
        .describe(
          'Modify the likelihood of specified tokens appearing in the completion. Accepts a json object that maps tokens (specified by their token ID in the tokenizer) to an associated bias value from -100 to 100. Mathematically, the bias is added to the logits generated by the model prior to sampling. The exact effect will vary per model, but values between -1 and 1 should decrease or increase likelihood of selection; values like -100 or 100 should result in a ban or exclusive selection of the relevant token.',
        ),
      'user?': type('string').describe(
        'A unique identifier representing your end-user, which can help Azure OpenAI to monitor and detect abuse.',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
