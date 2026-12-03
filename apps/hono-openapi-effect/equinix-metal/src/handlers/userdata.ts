import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { ErrorSchema } from '../components'

export const userdataHandler = new Hono().post(
  '/userdata/validate',
  describeRoute({
    description: 'Validates user data (Userdata)',
    operationId: 'validateUserdata',
    responses: {
      '204': { description: 'no content' },
      '401': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
        },
        description: 'unauthorized',
      },
      '422': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
        },
        description: 'unprocessable entity',
      },
    },
    summary: 'Validate user data',
    tags: ['Userdata'],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(Schema.Struct({ userdata: Schema.optionalKey(Schema.String) })),
  ),
  (c) => { throw new Error('Not implemented') },
)
