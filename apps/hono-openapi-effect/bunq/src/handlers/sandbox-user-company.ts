import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  SandboxUserCompanySchema,
  SandboxUserCompanyCreateSchema,
  GenericErrorResponse,
} from '../components'

export const sandboxUserCompanyHandler = new Hono().post(
  '/sandbox-user-company',
  describeRoute({
    tags: ['sandbox-user-company'],
    summary: '',
    operationId: 'CREATE_SandboxUserCompany',
    description: 'Used to create a sandbox userCompany.',
    responses: {
      '200': {
        description: 'Used to create a sandbox userCompany.',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(SandboxUserCompanyCreateSchema)),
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
  validator('json', Schema.toStandardSchemaV1(SandboxUserCompanySchema)),
  (c) => { throw new Error('Not implemented') },
)
