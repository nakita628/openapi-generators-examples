import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const LabelSchema = z
  .object({
    name: z.string().meta({ description: 'The name of the label.', examples: ['team'] }),
    value: z.string().meta({ description: 'The value of the label.', examples: ['development'] }),
  })
  .meta({ ref: 'Label' })

export type Label = z.infer<typeof LabelSchema>

export const CommonSecretPropertiesSchema = z
  .object({
    name: z
      .string()
      .meta({
        description: 'The name of the secret. Immutable after creation.',
        examples: ['my_secret'],
      }),
    description: z
      .string()
      .meta({
        description: 'The human readable description of the secret.',
        examples: ['My secret'],
      }),
    labels: z
      .array(LabelSchema)
      .min(0)
      .max(10)
      .meta({ description: 'Key-value pairs associated with the secret.' }),
  })
  .meta({ ref: 'CommonSecretProperties' })

export type CommonSecretProperties = z.infer<typeof CommonSecretPropertiesSchema>

export const SecretMetadataSchema = z
  .object({
    uuid: z
      .uuid()
      .meta({
        description: 'The unique ID of the secret.',
        examples: ['01543325-00b3-4f69-b124-51f54835a245'],
        readOnly: true,
      }),
    org_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(1n).max(9223372036854775808n))
      .meta({ description: 'The ID of the organization the secret belongs to.', readOnly: true }),
    stack_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(1n).max(9223372036854775808n))
      .meta({ description: 'The ID of the stack the secret belongs to.', readOnly: true }),
    created_by: z
      .string()
      .meta({ description: 'The ID of the user who created the secret.', readOnly: true }),
    created_at: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(0n).max(9223372036854775808n))
      .meta({ description: 'The timestamp of secret creation.', readOnly: true }),
    modified_at: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(0n).max(9223372036854775808n))
      .meta({ description: 'The timestamp of the last secret modification.', readOnly: true }),
  })
  .meta({ ref: 'SecretMetadata' })

export type SecretMetadata = z.infer<typeof SecretMetadataSchema>

export const SecretSchema = z
  .intersection(
    CommonSecretPropertiesSchema,
    z.object({
      plaintext: z
        .string()
        .meta({
          description: 'The secret value. Only used for creation and update, never returned.',
          examples: ['my secret value'],
          writeOnly: true,
        })
        .exactOptional(),
    }),
  )
  .meta({ ref: 'Secret' })

export type Secret = z.infer<typeof SecretSchema>

export const SecretWithMetadataSchema = z
  .intersection(CommonSecretPropertiesSchema, SecretMetadataSchema)
  .meta({ ref: 'SecretWithMetadata' })

export type SecretWithMetadata = z.infer<typeof SecretWithMetadataSchema>

export const DecryptedSecretSchema = z
  .intersection(
    SecretWithMetadataSchema,
    z.object({
      plaintext: z
        .string()
        .meta({ description: 'The secret value.', examples: ['my secret value'], readOnly: true })
        .exactOptional(),
    }),
  )
  .meta({ ref: 'DecryptedSecret' })

export type DecryptedSecret = z.infer<typeof DecryptedSecretSchema>

export const ApiResponseSchema = z
  .object({
    message: z.string().meta({ examples: ['Operation succeeded'] }),
    code: z.enum(['ok', 'invalid_name', 'invalid_label_name', 'invalid_label_value']),
  })
  .meta({ ref: 'ApiResponse' })

export type ApiResponse = z.infer<typeof ApiResponseSchema>

export const SecretAuthSecurityScheme = {
  type: 'http',
  scheme: 'bearer',
  bearerFormat: 'Grafana Cloud',
}

export const SecretRequestBody = {
  description: 'An object containing the secret to be added or updated.',
  required: true,
  content: { 'application/json': { schema: resolver(SecretSchema) } },
}

export const SucessfulOperationResponse = {
  description: 'A successful operation',
  content: { 'application/json': { schema: resolver(ApiResponseSchema) } },
}
export const SecretWithMetadataResponse = {
  description: 'A single secret with metadata',
  content: { 'application/json': { schema: resolver(SecretWithMetadataSchema) } },
}
export const SecretsWithMetadataResponse = {
  description: 'A list of secrets with metadata',
  content: {
    'application/json': {
      schema: resolver(z.object({ secrets: z.array(SecretWithMetadataSchema) })),
    },
  },
}
export const DecryptedSecretResponse = {
  description: 'A single secret with metadata and the secret value as plaintext.',
  content: { 'application/json': { schema: resolver(DecryptedSecretSchema) } },
}
export const UnauthorizedErrorResponse = { description: 'Unauthorized' }
