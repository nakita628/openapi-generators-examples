import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const LabelSchema = v.object({
  name: v.pipe(
    v.string(),
    v.description('The name of the label.'),
    v.metadata({ examples: ['team'] }),
  ),
  value: v.pipe(
    v.string(),
    v.description('The value of the label.'),
    v.metadata({ examples: ['development'] }),
  ),
})

export type Label = v.InferOutput<typeof LabelSchema>

export const CommonSecretPropertiesSchema = v.object({
  name: v.pipe(
    v.string(),
    v.description('The name of the secret. Immutable after creation.'),
    v.metadata({ examples: ['my_secret'] }),
  ),
  description: v.pipe(
    v.string(),
    v.description('The human readable description of the secret.'),
    v.metadata({ examples: ['My secret'] }),
  ),
  labels: v.pipe(
    v.pipe(v.array(LabelSchema), v.minLength(0), v.maxLength(10)),
    v.description('Key-value pairs associated with the secret.'),
  ),
})

export type CommonSecretProperties = v.InferOutput<typeof CommonSecretPropertiesSchema>

export const SecretMetadataSchema = v.object({
  uuid: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('The unique ID of the secret.'),
    v.metadata({ examples: ['01543325-00b3-4f69-b124-51f54835a245'], readOnly: true }),
  ),
  org_id: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
      v.minValue(1n),
      v.maxValue(9223372036854775808n),
    ),
    v.description('The ID of the organization the secret belongs to.'),
    v.metadata({ readOnly: true }),
  ),
  stack_id: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
      v.minValue(1n),
      v.maxValue(9223372036854775808n),
    ),
    v.description('The ID of the stack the secret belongs to.'),
    v.metadata({ readOnly: true }),
  ),
  created_by: v.pipe(
    v.string(),
    v.description('The ID of the user who created the secret.'),
    v.metadata({ readOnly: true }),
  ),
  created_at: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
      v.minValue(0n),
      v.maxValue(9223372036854775808n),
    ),
    v.description('The timestamp of secret creation.'),
    v.metadata({ readOnly: true }),
  ),
  modified_at: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
      v.minValue(0n),
      v.maxValue(9223372036854775808n),
    ),
    v.description('The timestamp of the last secret modification.'),
    v.metadata({ readOnly: true }),
  ),
})

export type SecretMetadata = v.InferOutput<typeof SecretMetadataSchema>

export const SecretSchema = v.intersect([
  CommonSecretPropertiesSchema,
  v.partial(
    v.object({
      plaintext: v.pipe(
        v.string(),
        v.description('The secret value. Only used for creation and update, never returned.'),
        v.metadata({ examples: ['my secret value'], writeOnly: true }),
      ),
    }),
  ),
])

export type Secret = v.InferOutput<typeof SecretSchema>

export const SecretWithMetadataSchema = v.intersect([
  CommonSecretPropertiesSchema,
  SecretMetadataSchema,
])

export type SecretWithMetadata = v.InferOutput<typeof SecretWithMetadataSchema>

export const DecryptedSecretSchema = v.intersect([
  SecretWithMetadataSchema,
  v.partial(
    v.object({
      plaintext: v.pipe(
        v.string(),
        v.description('The secret value.'),
        v.metadata({ examples: ['my secret value'], readOnly: true }),
      ),
    }),
  ),
])

export type DecryptedSecret = v.InferOutput<typeof DecryptedSecretSchema>

export const ApiResponseSchema = v.object({
  message: v.pipe(v.string(), v.metadata({ examples: ['Operation succeeded'] })),
  code: v.picklist(['ok', 'invalid_name', 'invalid_label_name', 'invalid_label_value']),
})

export type ApiResponse = v.InferOutput<typeof ApiResponseSchema>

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
    'application/json': { schema: v.object({ secrets: v.array(SecretWithMetadataSchema) }) },
  },
}
export const DecryptedSecretResponse = {
  description: 'A single secret with metadata and the secret value as plaintext.',
  content: { 'application/json': { schema: DecryptedSecretSchema } },
}
export const UnauthorizedErrorResponse = { description: 'Unauthorized' }

export const getSecretsHandler = defineHandler({
  response: v.object({ secrets: v.array(SecretWithMetadataSchema) }),
})

export const postSecretsHandler = defineHandler({
  json: SecretSchema,
  response: SecretWithMetadataSchema,
})

export const getSecretsFindByLabelsHandler = defineHandler({
  response: v.object({ secrets: v.array(SecretWithMetadataSchema) }),
})

export const getSecretsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: SecretWithMetadataSchema,
})

export const putSecretsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: SecretSchema,
  response: SecretWithMetadataSchema,
})

export const deleteSecretsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: ApiResponseSchema,
})

export const getSecretsIdDecryptHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: DecryptedSecretSchema,
})
