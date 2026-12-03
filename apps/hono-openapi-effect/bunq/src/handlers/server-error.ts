import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { ServerErrorSchema, ServerErrorCreateSchema, GenericErrorResponse } from '../components'

export const serverErrorHandler = new Hono().post(
  '/server-error',
  describeRoute({
    tags: ['server-error'],
    summary: '',
    operationId: 'CREATE_ServerError',
    description: 'An endpoint that will always throw an error.',
    responses: {
      '200': {
        description: 'An endpoint that will always throw an error.',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ServerErrorCreateSchema)),
          },
        },
        headers: {
          'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
          'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
          'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
        },
      },
      '400': GenericErrorResponse,
    },
  }),
  validator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        'cache-control': Schema.optionalKey(Schema.String),
        'user-agent': Schema.String,
        'x-bunq-language': Schema.optionalKey(Schema.String),
        'x-bunq-region': Schema.optionalKey(Schema.String),
        'x-bunq-client-request-id': Schema.optionalKey(Schema.String),
        'x-bunq-geolocation': Schema.optionalKey(Schema.String),
        'x-bunq-client-authentication': Schema.String,
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(ServerErrorSchema)),
  (c) => { throw new Error('Not implemented') },
)
