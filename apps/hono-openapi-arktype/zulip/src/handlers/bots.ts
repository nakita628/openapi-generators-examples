import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { JsonSuccessBaseSchema, CodedErrorSchema } from '../components'

export const botsHandler = new Hono()
  .get(
    '/bots/:bot_id/api_key',
    describeRoute({
      operationId: 'get-bot-api-key',
      summary: "Get a bot's API key",
      tags: ['users'],
      description:
        "Fetch the API key for a bot user. Only the bot's owner and\norganization administrators have access to a bot's API key.\n\n**Changes**: New in Zulip 12.0 (feature level 463).\n",
      responses: {
        '200': {
          description: 'Success.',
          content: {
            'application/json': {
              schema: resolver(
                type(JsonSuccessBaseSchema).and(
                  type({
                    'result?': 'unknown',
                    'msg?': 'unknown',
                    'ignored_parameters_unsupported?': 'unknown',
                    'api_key?': type('string').describe('The API key for the bot.\n'),
                    '+': 'reject',
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Bad request.',
          content: {
            'application/json': {
              schema: resolver(
                type(CodedErrorSchema).and(
                  type('unknown').describe(
                    'An example JSON response when the bot ID is invalid:\n',
                  ),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      type({
        bot_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/bots/:bot_id/api_key/regenerate',
    describeRoute({
      operationId: 'regenerate-bot-api-key',
      summary: "Regenerate a bot's API key",
      tags: ['users'],
      description:
        "Generate a new API key for a bot user. Only the bot's owner and\norganization administrators have access to a bot's API key.\n",
      responses: {
        '200': {
          description: 'Success.',
          content: {
            'application/json': {
              schema: resolver(
                type(JsonSuccessBaseSchema).and(
                  type({
                    'result?': 'unknown',
                    'msg?': 'unknown',
                    'ignored_parameters_unsupported?': 'unknown',
                    'api_key?': type('string').describe('The new API key for the bot.\n'),
                    '+': 'reject',
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Bad request.',
          content: {
            'application/json': {
              schema: resolver(
                type(CodedErrorSchema).and(
                  type('unknown').describe(
                    'An example JSON response when the bot ID is invalid:\n',
                  ),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      type({
        bot_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
