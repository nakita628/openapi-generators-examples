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

export const AuthentiqIDSchema = Type.Object(
  {
    devtoken: Type.Optional(Type.String({ description: 'device token for push messages' })),
    sub: Type.String({ description: 'UUID and public signing key' }),
  },
  { ref: 'AuthentiqID', description: 'Authentiq ID in JWT format, self-signed.\n' },
)

export type AuthentiqID = Static<typeof AuthentiqIDSchema>

export const ClaimsSchema = Type.Object(
  {
    email: Type.Optional(Type.String({ description: '' })),
    phone: Type.Optional(Type.String({ description: '' })),
    scope: Type.String({ description: 'claim scope' }),
    sub: Type.String({ description: 'UUID' }),
    type: Type.Optional(Type.String({ description: '' })),
  },
  { ref: 'Claims', description: 'Claim in JWT format, self- or issuer-signed. \n' },
)

export type Claims = Static<typeof ClaimsSchema>

export const ErrorSchema = Type.Object(
  {
    detail: Type.Optional(Type.String()),
    error: Type.Integer(),
    title: Type.Optional(Type.String()),
    type: Type.Optional(Type.String({ description: 'unique uri for this error' })),
  },
  { ref: 'Error' },
)

export type Error = Static<typeof ErrorSchema>

export const PushTokenSchema = Type.Object(
  {
    aud: Type.String({ description: 'audience (URI)' }),
    exp: Type.Optional(Type.Integer()),
    iat: Type.Optional(Type.Integer()),
    iss: Type.String({ description: 'issuer (URI)' }),
    nbf: Type.Optional(Type.Integer()),
    sub: Type.String({ description: 'UUID and public signing key' }),
  },
  { ref: 'PushToken', description: 'PushToken in JWT format, self-signed. \n' },
)

export type PushToken = Static<typeof PushTokenSchema>

export const JobIDParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const PKParamsSchema = resolver(toStandardSchemaV1(Type.String()))

export const AuthentiqIDRequestBody = {
  content: { 'application/jwt': { schema: resolver(toStandardSchemaV1(AuthentiqIDSchema)) } },
  description: 'Authentiq ID to register',
  required: true,
}

export const ErrorResponseResponse = {
  content: { '*/*': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
  description: 'Error response',
}
