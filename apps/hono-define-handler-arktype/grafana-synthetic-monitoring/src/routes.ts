import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const LabelSchema = type({
  name: type('string').describe('The name of the label.'),
  value: type('string').describe('The value of the label.'),
})

export type Label = typeof LabelSchema.infer

export const CommonSecretPropertiesSchema = type({
  name: type('string').describe('The name of the secret. Immutable after creation.'),
  description: type('string').describe('The human readable description of the secret.'),
  labels: type(type(LabelSchema).array())
    .and(type('0 <= unknown[] <= 10'))
    .describe('Key-value pairs associated with the secret.'),
})

export type CommonSecretProperties = typeof CommonSecretPropertiesSchema.infer

export const SecretMetadataSchema = type({
  uuid: type('string.uuid').describe('The unique ID of the secret.'),
  org_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .narrow(
      (data, ctx) => data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
    )
    .describe('The ID of the organization the secret belongs to.'),
  stack_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .narrow(
      (data, ctx) => data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
    )
    .describe('The ID of the stack the secret belongs to.'),
  created_by: type('string').describe('The ID of the user who created the secret.'),
  created_at: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
    .narrow(
      (data, ctx) => data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
    )
    .describe('The timestamp of secret creation.'),
  modified_at: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
    .narrow(
      (data, ctx) => data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
    )
    .describe('The timestamp of the last secret modification.'),
})

export type SecretMetadata = typeof SecretMetadataSchema.infer

export const SecretSchema = type(CommonSecretPropertiesSchema).and(
  type({
    'plaintext?': type('string').describe(
      'The secret value. Only used for creation and update, never returned.',
    ),
  }),
)

export type Secret = typeof SecretSchema.infer

export const SecretWithMetadataSchema = type(CommonSecretPropertiesSchema).and(SecretMetadataSchema)

export type SecretWithMetadata = typeof SecretWithMetadataSchema.infer

export const DecryptedSecretSchema = type(SecretWithMetadataSchema).and(
  type({ 'plaintext?': type('string').describe('The secret value.') }),
)

export type DecryptedSecret = typeof DecryptedSecretSchema.infer

export const ApiResponseSchema = type({
  message: 'string',
  code: "'ok' | 'invalid_name' | 'invalid_label_name' | 'invalid_label_value'",
})

export type ApiResponse = typeof ApiResponseSchema.infer

export const SecretAuthSecurityScheme = {
  type: 'http',
  scheme: 'bearer',
  bearerFormat: 'Grafana Cloud',
}

export const SecretRequestBody = {
  description: 'An object containing the secret to be added or updated.',
  required: true,
  content: { 'application/json': { schema: SecretSchema } },
}

export const SucessfulOperationResponse = {
  description: 'A successful operation',
  content: { 'application/json': { schema: ApiResponseSchema } },
}
export const SecretWithMetadataResponse = {
  description: 'A single secret with metadata',
  content: { 'application/json': { schema: SecretWithMetadataSchema } },
}
export const SecretsWithMetadataResponse = {
  description: 'A list of secrets with metadata',
  content: {
    'application/json': { schema: type({ secrets: type(SecretWithMetadataSchema).array() }) },
  },
}
export const DecryptedSecretResponse = {
  description: 'A single secret with metadata and the secret value as plaintext.',
  content: { 'application/json': { schema: DecryptedSecretSchema } },
}
export const UnauthorizedErrorResponse = { description: 'Unauthorized' }

export const getSecretsHandler = defineHandler({
  response: { '~standard': type({ secrets: type(SecretWithMetadataSchema).array() })['~standard'] },
})

export const postSecretsHandler = defineHandler({
  json: { '~standard': SecretSchema['~standard'] },
  response: { '~standard': SecretWithMetadataSchema['~standard'] },
})

export const getSecretsFindByLabelsHandler = defineHandler({
  response: { '~standard': type({ secrets: type(SecretWithMetadataSchema).array() })['~standard'] },
})

export const getSecretsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': SecretWithMetadataSchema['~standard'] },
})

export const putSecretsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': SecretSchema['~standard'] },
  response: { '~standard': SecretWithMetadataSchema['~standard'] },
})

export const deleteSecretsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': ApiResponseSchema['~standard'] },
})

export const getSecretsIdDecryptHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': DecryptedSecretSchema['~standard'] },
})
