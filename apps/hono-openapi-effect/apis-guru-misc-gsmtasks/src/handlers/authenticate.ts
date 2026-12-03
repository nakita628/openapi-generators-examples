import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { AuthTokenSchema } from '../components'

export const authenticateHandler = new Hono().post(
  '/authenticate/',
  describeRoute({
    operationId: 'authenticate_create',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(AuthTokenSchema)) },
        },
        description: '',
      },
    },
    tags: ['authenticate'],
  }),
  validator('json', Schema.toStandardSchemaV1(AuthTokenSchema)),
  validator('form', Schema.toStandardSchemaV1(AuthTokenSchema)),
  (c) => { throw new Error('Not implemented') },
)
