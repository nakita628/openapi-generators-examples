import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { RecordsResponseSchema } from '../components'

export const recordsHandler = new Hono().get(
  '/records/:field',
  describeRoute({
    operationId: 'get_records_by_field',
    summary: 'GET /records/{field}',
    description: 'Get top performances in a stat',
    tags: ['records'],
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json; charset=utf-8': {
            schema: resolver(type(RecordsResponseSchema).array()),
          },
        },
      },
    },
  }),
  validator('param', type({ field: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
