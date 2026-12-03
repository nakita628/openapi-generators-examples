import { t } from 'elysia'
import { GuidSchema, StandardHeaderSchemaSchema } from './schemas'

export const PaypalRequestIdParamsSchema = t.String({
  pattern: '^.*$',
  minLength: 1,
  maxLength: 10000,
  description: 'A unique ID identifying the request header for idempotency purposes.',
})

export const AuthorizationParamsSchema = StandardHeaderSchemaSchema

export const PaypalAuthAssertionParamsSchema = t.String({
  pattern: '^.*$',
  minLength: 1,
  maxLength: 10000,
  description:
    'Header for an API client-provided JWT assertion that identifies the merchant. Establishing the consent to act-on-behalf of a merchant is a prerequisite for using this header.',
})

export const UserAgentParamsSchema = StandardHeaderSchemaSchema

export const PaypalClientMetadataIdParamsSchema = GuidSchema
