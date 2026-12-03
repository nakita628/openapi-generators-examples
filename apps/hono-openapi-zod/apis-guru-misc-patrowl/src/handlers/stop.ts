import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      scanId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
