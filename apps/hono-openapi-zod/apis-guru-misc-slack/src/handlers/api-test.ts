import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
              z
                .looseObject({ ok: DefsOkTrueSchema })
                .refine((val) =>
                  Object.entries(val).every(
                    ([key, value]) => ['ok'].includes(key) || z.object({}).safeParse(value).success,
                  ),
                )
                .meta({ description: 'Schema for successful response api.test method' }),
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
              z
                .looseObject({ error: z.string(), ok: DefsOkFalseSchema })
                .refine((val) =>
                  Object.entries(val).every(
                    ([key, value]) =>
                      ['error', 'ok'].includes(key) || z.object({}).safeParse(value).success,
                  ),
                )
                .meta({ description: 'Schema for error response api.test method' }),
            ),
          },
        },
        description: 'Artificial error response',
      },
    },
    security: [{ slackAuth: ['none'] }],
    tags: ['api'],
  }),
  validator(
    'query',
    z.object({ error: z.string().exactOptional(), foo: z.string().exactOptional() }),
  ),
  (c) => { throw new Error('Not implemented') },
)
