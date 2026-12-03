import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { ErrorResponseSchema } from '../components'

export const daemonsHandler = new Hono().get(
  '/daemons/:daemon/token',
  describeRoute({
    operationId: 'getDaemonToken',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String }))),
          },
        },
        description: 'Successful get operation',
      },
      '400': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
        },
        description: 'Failure',
      },
      '403': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
        },
        description: 'Bad credentials',
      },
    },
    summary: 'Get a token for opening a daemon connection',
    tags: ['daemon'],
  }),
  validator('param', Schema.toStandardSchemaV1(Schema.Struct({ daemon: Schema.String }))),
  (c) => { throw new Error('Not implemented') },
)
