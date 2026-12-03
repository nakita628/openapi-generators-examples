import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const _200OKSchema = type({
  'dkimKeys?': 'unknown[] | null',
  status: "'emailNotFound' | 'emailNotVerified' | 'created'",
  '+': 'delete',
})

export type _200OK = typeof _200OKSchema.infer

export const _401UnauthorizedSchema = type({
  status: '401',
  title: "'Unauthorized'",
  traceId: type('string').and(/^00-[0-9a-f]{32}-[0-9a-f]{16}-00$/),
  type: "'https://tools.ietf.org/html/rfc7235#section-3.1'",
  '+': 'delete',
})

export type _401Unauthorized = typeof _401UnauthorizedSchema.infer

export const AppKeySecurityScheme = { in: 'header', name: 'X-VTEX-API-AppKey', type: 'apiKey' }
export const AppTokenSecurityScheme = { in: 'header', name: 'X-VTEX-API-AppToken', type: 'apiKey' }

export const postApiMailServicePvtProvidersEmailProviderDkimHandler = defineHandler({
  param: { '~standard': type({ EmailProvider: 'string' })['~standard'] },
  response: { '~standard': _200OKSchema['~standard'] },
})
