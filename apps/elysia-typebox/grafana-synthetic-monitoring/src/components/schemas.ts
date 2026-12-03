import { t } from 'elysia'

export const LabelSchema = t.Object({
  name: t.String({ example: 'team', description: 'The name of the label.' }),
  value: t.String({ example: 'development', description: 'The value of the label.' }),
})

export const CommonSecretPropertiesSchema = t.Object({
  name: t.String({
    example: 'my_secret',
    description: 'The name of the secret. Immutable after creation.',
  }),
  description: t.String({
    example: 'My secret',
    description: 'The human readable description of the secret.',
  }),
  labels: t.Array(LabelSchema, {
    minItems: 0,
    maxItems: 10,
    description: 'Key-value pairs associated with the secret.',
  }),
})

export const SecretMetadataSchema = t.Object({
  uuid: t.Readonly(
    t.String({
      format: 'uuid',
      example: '01543325-00b3-4f69-b124-51f54835a245',
      description: 'The unique ID of the secret.',
      readOnly: true,
    }),
  ),
  org_id: t.Readonly(
    t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9223372036854776000,
      description: 'The ID of the organization the secret belongs to.',
      readOnly: true,
    }),
  ),
  stack_id: t.Readonly(
    t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9223372036854776000,
      description: 'The ID of the stack the secret belongs to.',
      readOnly: true,
    }),
  ),
  created_by: t.Readonly(
    t.String({ description: 'The ID of the user who created the secret.', readOnly: true }),
  ),
  created_at: t.Readonly(
    t.Integer({
      format: 'int64',
      minimum: 0,
      maximum: 9223372036854776000,
      description: 'The timestamp of secret creation.',
      readOnly: true,
    }),
  ),
  modified_at: t.Readonly(
    t.Integer({
      format: 'int64',
      minimum: 0,
      maximum: 9223372036854776000,
      description: 'The timestamp of the last secret modification.',
      readOnly: true,
    }),
  ),
})

export const SecretSchema = t.Intersect([
  CommonSecretPropertiesSchema,
  t.Object({
    plaintext: t.Optional(
      t.String({
        example: 'my secret value',
        description: 'The secret value. Only used for creation and update, never returned.',
        writeOnly: true,
      }),
    ),
  }),
])

export const SecretWithMetadataSchema = t.Intersect([
  CommonSecretPropertiesSchema,
  SecretMetadataSchema,
])

export const DecryptedSecretSchema = t.Intersect([
  SecretWithMetadataSchema,
  t.Object({
    plaintext: t.ReadonlyOptional(
      t.String({ example: 'my secret value', description: 'The secret value.', readOnly: true }),
    ),
  }),
])

export const ApiResponseSchema = t.Object({
  message: t.String({ example: 'Operation succeeded' }),
  code: t.UnionEnum(['ok', 'invalid_name', 'invalid_label_name', 'invalid_label_value'], {
    default: undefined,
  }),
})
