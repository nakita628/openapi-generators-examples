import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  SandboxUserPersonSchema,
  SandboxUserPersonCreateSchema,
  GenericErrorResponse,
} from '../components'

export const sandboxUserPersonHandler = new Hono().post(
  '/sandbox-user-person',
  describeRoute({
    tags: ['sandbox-user-person'],
    summary: '',
    operationId: 'CREATE_SandboxUserPerson',
    description: 'Used to create a sandbox userPerson.',
    responses: {
      '200': {
        description: 'Used to create a sandbox userPerson.',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(SandboxUserPersonCreateSchema)),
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
  validator('json', Schema.toStandardSchemaV1(SandboxUserPersonSchema)),
  (c) => { throw new Error('Not implemented') },
)
