import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'

export const adminHandler = new Hono().post(
  '/admin/reload',
  describeRoute({
    tags: ['Admin'],
    description: 'restarts the app',
    operationId: 'reloadApp',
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
  (c) => { throw new Error('Not implemented') },
)
