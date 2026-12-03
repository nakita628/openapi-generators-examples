import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
              type({ ok: DefsOkTrueSchema })
                .narrow((data) =>
                  Object.entries(data).every(
                    ([key, value]) => ['ok'].includes(key) || type({}).allows(value),
                  ),
                )
                .describe('Schema for successful response api.test method'),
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
              type({ error: 'string', ok: DefsOkFalseSchema })
                .narrow((data) =>
                  Object.entries(data).every(
                    ([key, value]) => ['error', 'ok'].includes(key) || type({}).allows(value),
                  ),
                )
                .describe('Schema for error response api.test method'),
            ),
          },
        },
        description: 'Artificial error response',
      },
    },
    security: [{ slackAuth: ['none'] }],
    tags: ['api'],
  }),
  validator('query', type({ 'error?': 'string', 'foo?': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
