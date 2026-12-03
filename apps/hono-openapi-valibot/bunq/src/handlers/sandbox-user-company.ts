import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
        content: { 'application/json': { schema: resolver(SandboxUserCompanyCreateSchema) } },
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
    v.object({
      'cache-control': v.optional(v.string()),
      'user-agent': v.string(),
      'x-bunq-language': v.optional(v.string()),
      'x-bunq-region': v.optional(v.string()),
      'x-bunq-client-request-id': v.optional(v.string()),
      'x-bunq-geolocation': v.optional(v.string()),
      'x-bunq-client-authentication': v.string(),
    }),
  ),
  validator('json', SandboxUserCompanySchema),
  (c) => { throw new Error('Not implemented') },
)
