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
    description: 'Used to create a sandbox userCompany.',
    operationId: 'CREATE_SandboxUserCompany',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(SandboxUserCompanyCreateSchema)),
          },
        },
        description: 'Used to create a sandbox userCompany.',
        headers: {
          'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
          'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
          'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
        },
      },
      '400': GenericErrorResponse,
    },
    summary: '',
    tags: ['sandbox-user-company'],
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
