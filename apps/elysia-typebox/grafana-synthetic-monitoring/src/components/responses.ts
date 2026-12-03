import { t } from 'elysia'
import { ApiResponseSchema, DecryptedSecretSchema, SecretWithMetadataSchema } from './schemas'

export const SucessfulOperationResponseSchema = ApiResponseSchema

export const SecretWithMetadataResponseSchema = SecretWithMetadataSchema

export const SecretsWithMetadataResponseSchema = t.Object({
  secrets: t.Array(SecretWithMetadataSchema),
})

export const DecryptedSecretResponseSchema = DecryptedSecretSchema

export const UnauthorizedErrorResponseSchema = t.Void()
