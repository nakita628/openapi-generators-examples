import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
                z.intersection(
                  JsonSuccessBaseSchema,
                  z
                    .strictObject({
                      result: z.any().exactOptional(),
                      msg: z.any().exactOptional(),
                      ignored_parameters_unsupported: z.any().exactOptional(),
                      api_key: z
                        .string()
                        .meta({ description: 'The API key for the bot.\n' })
                        .exactOptional(),
                    })
                    .meta({
                      examples: [
                        { msg: '', result: 'success', api_key: 'hkA04ZYcqXKalvYMA8OeXSfzUOLrtbZv' },
                      ],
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
                z.intersection(
                  CodedErrorSchema,
                  z
                    .any()
                    .meta({
                      description: 'An example JSON response when the bot ID is invalid:\n',
                      examples: [{ code: 'BAD_REQUEST', msg: 'No such bot', result: 'error' }],
                    }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      z.object({
        bot_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
                z.intersection(
                  JsonSuccessBaseSchema,
                  z
                    .strictObject({
                      result: z.any().exactOptional(),
                      msg: z.any().exactOptional(),
                      ignored_parameters_unsupported: z.any().exactOptional(),
                      api_key: z
                        .string()
                        .meta({ description: 'The new API key for the bot.\n' })
                        .exactOptional(),
                    })
                    .meta({
                      examples: [
                        { msg: '', result: 'success', api_key: 'hkA04ZYcqXKalvYMA8OeXSfzUOLrtbZv' },
                      ],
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
                z.intersection(
                  CodedErrorSchema,
                  z
                    .any()
                    .meta({
                      description: 'An example JSON response when the bot ID is invalid:\n',
                      examples: [{ code: 'BAD_REQUEST', msg: 'No such bot', result: 'error' }],
                    }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      z.object({
        bot_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
