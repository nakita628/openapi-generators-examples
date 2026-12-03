import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
            schema: resolver(Schema.toStandardSchemaV1(Schema.Array(RecordsResponseSchema))),
          },
        },
      },
    },
  }),
  validator('param', Schema.toStandardSchemaV1(Schema.Struct({ field: Schema.String }))),
  (c) => { throw new Error('Not implemented') },
)
