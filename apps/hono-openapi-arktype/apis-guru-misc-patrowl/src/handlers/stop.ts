import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      scanId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
