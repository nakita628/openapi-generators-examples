import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { ApiResponseSchema } from '../components'

export const stopHandler = new Hono().get(
  '/stop/:scanId',
  describeRoute({
    description: 'Stop a scan identified by id.',
    operationId: 'StopScanPage',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(ApiResponseSchema) } },
        description: 'successful operation',
      },
    },
    summary: 'Stop a scan',
    tags: ['patrowl-engine'],
  }),
  validator(
    'param',
    v.object({
      scanId: v.pipe(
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
