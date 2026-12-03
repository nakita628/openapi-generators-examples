import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { TransactionalMessageSchema } from '../components'

export const txHandler = new Hono().post(
  '/tx',
  describeRoute({
    tags: ['Transactional'],
    description: 'send message to a subscriber',
    operationId: 'transactWithSubscriber',
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({ data: Schema.optionalKey(Schema.Boolean) }),
              ),
            ),
          },
        },
      },
    },
  }),
  validator('json', Schema.toStandardSchemaV1(TransactionalMessageSchema)),
  (c) => { throw new Error('Not implemented') },
)
