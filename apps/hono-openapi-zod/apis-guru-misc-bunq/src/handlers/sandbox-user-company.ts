import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
        content: { 'application/json': { schema: resolver(SandboxUserCompanyCreateSchema) } },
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
    z.object({
      'cache-control': z.string().exactOptional(),
      'user-agent': z.string(),
      'x-bunq-language': z.string().exactOptional(),
      'x-bunq-region': z.string().exactOptional(),
      'x-bunq-client-request-id': z.string().exactOptional(),
      'x-bunq-geolocation': z.string().exactOptional(),
      'x-bunq-client-authentication': z.string(),
    }),
  ),
  validator('json', SandboxUserCompanySchema),
  (c) => { throw new Error('Not implemented') },
)
