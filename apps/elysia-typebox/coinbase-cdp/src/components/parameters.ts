import { t } from 'elysia'
import { PolicyGroupTypeSchema } from './schemas'

export const PageSizeParamsSchema = t.Integer({ maximum: 9007199254740991, default: 20 })

export const PageTokenParamsSchema = t.String()

export const IdempotencyKeyParamsSchema = t.String({ minLength: 1, maxLength: 128 })

export const XWalletAuthParamsSchema = t.String()

export const EndUserUserIdParamsSchema = t.String({ pattern: '^[a-zA-Z0-9-]{1,100}$' })

export const ProjectIDOptionalParamsSchema = t.String({
  pattern: '^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
  example: '8e03978e-40d5-43e8-bc93-6894a57f9324',
})

export const XWalletAuthOptionalParamsSchema = t.String()

export const XDeveloperAuthParamsSchema = t.String()

export const PolicyGroupTypeParamsSchema = PolicyGroupTypeSchema

export const OnrampPartnerIdParamsSchema = t.String({
  format: 'uuid',
  pattern: '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$',
})

export const WebhookSignatureParamsSchema = t.String()

export const Hook0SignatureParamsSchema = t.String()
