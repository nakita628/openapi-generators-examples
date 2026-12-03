import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { OperationSchema } from '../components'

export const operationHandler = new Hono().get(
  '/operation/:id',
  describeRoute({
    tags: ['operation'],
    responses: {
      '200': {
        description: '200',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(OperationSchema)) },
        },
      },
    },
    description: '',
    summary: 'Retrieve Operation details',
    operationId: 'get-operation',
  }),
  validator(
    'param',
    Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  ),
  (c) => { throw new Error('Not implemented') },
)
