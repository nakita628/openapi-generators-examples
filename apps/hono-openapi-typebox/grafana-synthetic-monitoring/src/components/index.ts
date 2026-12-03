import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const LabelSchema = Type.Object(
  {
    name: Type.String({ description: 'The name of the label.', examples: ['team'] }),
    value: Type.String({ description: 'The value of the label.', examples: ['development'] }),
  },
  { ref: 'Label' },
)

export type Label = Static<typeof LabelSchema>

export const CommonSecretPropertiesSchema = Type.Object(
  {
    name: Type.String({
      description: 'The name of the secret. Immutable after creation.',
      examples: ['my_secret'],
    }),
    description: Type.String({
      description: 'The human readable description of the secret.',
      examples: ['My secret'],
    }),
    labels: Type.Array(LabelSchema, {
      minItems: 0,
      maxItems: 10,
      description: 'Key-value pairs associated with the secret.',
    }),
  },
  { ref: 'CommonSecretProperties' },
)

export type CommonSecretProperties = Static<typeof CommonSecretPropertiesSchema>

export const SecretMetadataSchema = Type.Object(
  {
    uuid: Type.String({
      format: 'uuid',
      description: 'The unique ID of the secret.',
      examples: ['01543325-00b3-4f69-b124-51f54835a245'],
      readOnly: true,
    }),
    org_id: Type.Integer({
      minimum: 1,
      maximum: 9223372036854776000,
      description: 'The ID of the organization the secret belongs to.',
      readOnly: true,
    }),
    stack_id: Type.Integer({
      minimum: 1,
      maximum: 9223372036854776000,
      description: 'The ID of the stack the secret belongs to.',
      readOnly: true,
    }),
    created_by: Type.String({
      description: 'The ID of the user who created the secret.',
      readOnly: true,
    }),
    created_at: Type.Integer({
      minimum: 0,
      maximum: 9223372036854776000,
      description: 'The timestamp of secret creation.',
      readOnly: true,
    }),
    modified_at: Type.Integer({
      minimum: 0,
      maximum: 9223372036854776000,
      description: 'The timestamp of the last secret modification.',
      readOnly: true,
    }),
  },
  { ref: 'SecretMetadata' },
)

export type SecretMetadata = Static<typeof SecretMetadataSchema>

export const SecretSchema = Type.Intersect(
  [
    CommonSecretPropertiesSchema,
    Type.Object({
      plaintext: Type.Optional(
        Type.String({
          description: 'The secret value. Only used for creation and update, never returned.',
          examples: ['my secret value'],
          writeOnly: true,
        }),
      ),
    }),
  ],
  { ref: 'Secret' },
)

export type Secret = Static<typeof SecretSchema>

export const SecretWithMetadataSchema = Type.Intersect(
  [CommonSecretPropertiesSchema, SecretMetadataSchema],
  { ref: 'SecretWithMetadata' },
)

export type SecretWithMetadata = Static<typeof SecretWithMetadataSchema>

export const DecryptedSecretSchema = Type.Intersect(
  [
    SecretWithMetadataSchema,
    Type.Object({
      plaintext: Type.Optional(
        Type.String({
          description: 'The secret value.',
          examples: ['my secret value'],
          readOnly: true,
        }),
      ),
    }),
  ],
  { ref: 'DecryptedSecret' },
)

export type DecryptedSecret = Static<typeof DecryptedSecretSchema>

export const ApiResponseSchema = Type.Object(
  {
    message: Type.String({ examples: ['Operation succeeded'] }),
    code: Type.Union([
      Type.Literal('ok'),
      Type.Literal('invalid_name'),
      Type.Literal('invalid_label_name'),
      Type.Literal('invalid_label_value'),
    ]),
  },
  { ref: 'ApiResponse' },
)

export type ApiResponse = Static<typeof ApiResponseSchema>

export const SecretAuthSecurityScheme = {
  type: 'http',
  scheme: 'bearer',
  bearerFormat: 'Grafana Cloud',
}

export const SecretRequestBody = {
  description: 'An object containing the secret to be added or updated.',
  required: true,
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(SecretSchema)) } },
}

export const SucessfulOperationResponse = {
  description: 'A successful operation',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ApiResponseSchema)) } },
}
export const SecretWithMetadataResponse = {
  description: 'A single secret with metadata',
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(SecretWithMetadataSchema)) },
  },
}
export const SecretsWithMetadataResponse = {
  description: 'A list of secrets with metadata',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(Type.Object({ secrets: Type.Array(SecretWithMetadataSchema) })),
      ),
    },
  },
}
export const DecryptedSecretResponse = {
  description: 'A single secret with metadata and the secret value as plaintext.',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(DecryptedSecretSchema)) } },
}
export const UnauthorizedErrorResponse = { description: 'Unauthorized' }
