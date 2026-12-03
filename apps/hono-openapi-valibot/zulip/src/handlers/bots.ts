import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
                v.intersect([
                  JsonSuccessBaseSchema,
                  v.pipe(
                    v.partial(
                      v.strictObject({
                        result: v.any(),
                        msg: v.any(),
                        ignored_parameters_unsupported: v.any(),
                        api_key: v.pipe(v.string(), v.description('The API key for the bot.\n')),
                      }),
                    ),
                    v.metadata({
                      examples: [
                        { msg: '', result: 'success', api_key: 'hkA04ZYcqXKalvYMA8OeXSfzUOLrtbZv' },
                      ],
                    }),
                  ),
                ]),
              ),
            },
          },
        },
        '400': {
          description: 'Bad request.',
          content: {
            'application/json': {
              schema: resolver(
                v.intersect([
                  CodedErrorSchema,
                  v.pipe(
                    v.any(),
                    v.description('An example JSON response when the bot ID is invalid:\n'),
                    v.metadata({
                      examples: [{ code: 'BAD_REQUEST', msg: 'No such bot', result: 'error' }],
                    }),
                  ),
                ]),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        bot_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
                v.intersect([
                  JsonSuccessBaseSchema,
                  v.pipe(
                    v.partial(
                      v.strictObject({
                        result: v.any(),
                        msg: v.any(),
                        ignored_parameters_unsupported: v.any(),
                        api_key: v.pipe(
                          v.string(),
                          v.description('The new API key for the bot.\n'),
                        ),
                      }),
                    ),
                    v.metadata({
                      examples: [
                        { msg: '', result: 'success', api_key: 'hkA04ZYcqXKalvYMA8OeXSfzUOLrtbZv' },
                      ],
                    }),
                  ),
                ]),
              ),
            },
          },
        },
        '400': {
          description: 'Bad request.',
          content: {
            'application/json': {
              schema: resolver(
                v.intersect([
                  CodedErrorSchema,
                  v.pipe(
                    v.any(),
                    v.description('An example JSON response when the bot ID is invalid:\n'),
                    v.metadata({
                      examples: [{ code: 'BAD_REQUEST', msg: 'No such bot', result: 'error' }],
                    }),
                  ),
                ]),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        bot_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
