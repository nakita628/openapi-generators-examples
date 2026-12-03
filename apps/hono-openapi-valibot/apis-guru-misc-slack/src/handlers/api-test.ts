import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../components'

export const apiTestHandler = new Hono().get(
  '/api.test',
  describeRoute({
    description: 'Checks API calling code.',
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/api.test',
    },
    operationId: 'api_test',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: { response: { value: { ok: true } } },
            schema: resolver(
              v.pipe(
                v.pipe(
                  v.looseObject({ ok: DefsOkTrueSchema }),
                  v.check((input) =>
                    Object.entries(input).every(
                      ([key, value]) =>
                        ['ok'].includes(key) || v.safeParse(v.object({}), value).success,
                    ),
                  ),
                ),
                v.description('Schema for successful response api.test method'),
              ),
            ),
          },
        },
        description: 'Standard success response',
      },
      default: {
        content: {
          'application/json': {
            examples: {
              response: { value: { args: { error: 'my_error' }, error: 'my_error', ok: false } },
            },
            schema: resolver(
              v.pipe(
                v.pipe(
                  v.looseObject({ error: v.string(), ok: DefsOkFalseSchema }),
                  v.check((input) =>
                    Object.entries(input).every(
                      ([key, value]) =>
                        ['error', 'ok'].includes(key) || v.safeParse(v.object({}), value).success,
                    ),
                  ),
                ),
                v.description('Schema for error response api.test method'),
              ),
            ),
          },
        },
        description: 'Artificial error response',
      },
    },
    security: [{ slackAuth: ['none'] }],
    tags: ['api'],
  }),
  validator('query', v.partial(v.object({ error: v.string(), foo: v.string() }))),
  (c) => { throw new Error('Not implemented') },
)
