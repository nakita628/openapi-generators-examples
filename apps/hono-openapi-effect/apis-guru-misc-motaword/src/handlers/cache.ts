import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { OperationStatusSchema } from '../components'

export const cacheHandler = new Hono().delete(
  '/cache/:key',
  describeRoute({
    operationId: 'deleteCache',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(OperationStatusSchema)),
          },
        },
        description: 'Operation status',
      },
    },
    summary: 'Clear cache by key',
  }),
  validator('param', Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String }))),
  (c) => { throw new Error('Not implemented') },
)
