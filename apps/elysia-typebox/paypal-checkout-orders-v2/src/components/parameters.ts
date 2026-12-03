import { t } from 'elysia'
import { GuidSchema, StandardHeaderSchemaSchema } from './schemas'

export const PaypalClientMetadataIdParamsSchema = GuidSchema

export const AuthorizationParamsSchema = StandardHeaderSchemaSchema

export const PaypalAuthAssertionParamsSchema = t.String({
  pattern: '^.*$',
  minLength: 1,
  maxLength: 10000,
  description:
    'Header for an API client-provided JWT assertion that identifies the merchant. Establishing the consent to act-on-behalf of a merchant is a prerequisite for using this header.',
})
