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

export const GoneExceptionSchema = Type.Any({ ref: 'GoneException' })

export type GoneException = Static<typeof GoneExceptionSchema>

export const LimitExceededExceptionSchema = Type.Any({ ref: 'LimitExceededException' })

export type LimitExceededException = Static<typeof LimitExceededExceptionSchema>

export const ForbiddenExceptionSchema = Type.Any({ ref: 'ForbiddenException' })

export type ForbiddenException = Static<typeof ForbiddenExceptionSchema>

export const TimestampIso8601Schema = Type.String({
  ref: '__timestampIso8601',
  format: 'date-time',
})

export type TimestampIso8601 = Static<typeof TimestampIso8601Schema>

export const StringSchema = Type.String({ ref: '__string' })

export type String = Static<typeof StringSchema>

export const IdentitySchema = Type.Object(
  {
    SourceIp: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The source IP address of the TCP connection making the request to API Gateway.',
      }),
    ]),
    UserAgent: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The User Agent of the API caller.' }),
    ]),
  },
  { ref: 'Identity' },
)

export type Identity = Static<typeof IdentitySchema>

export const GetConnectionResponseSchema = Type.Object(
  {
    ConnectedAt: Type.Optional(
      Type.Intersect([
        TimestampIso8601Schema,
        Type.Any({
          description: 'The time in ISO 8601 format for when the connection was established.',
        }),
      ]),
    ),
    Identity: Type.Optional(Type.Intersect([IdentitySchema, Type.Any()])),
    LastActiveAt: Type.Optional(
      Type.Intersect([
        TimestampIso8601Schema,
        Type.Any({
          description: 'The time in ISO 8601 format for when the connection was last active.',
        }),
      ]),
    ),
  },
  { ref: 'GetConnectionResponse' },
)

export type GetConnectionResponse = Static<typeof GetConnectionResponseSchema>

export const PayloadTooLargeExceptionSchema = Type.Any({ ref: 'PayloadTooLargeException' })

export type PayloadTooLargeException = Static<typeof PayloadTooLargeExceptionSchema>

export const DataSchema = Type.String({
  ref: 'Data',
  maxLength: 131072,
  description: 'The data to be sent to the client specified by its connection id.',
})

export type Data = Static<typeof DataSchema>

export const DeleteConnectionRequestSchema = Type.Object({}, { ref: 'DeleteConnectionRequest' })

export type DeleteConnectionRequest = Static<typeof DeleteConnectionRequestSchema>

export const GetConnectionRequestSchema = Type.Object({}, { ref: 'GetConnectionRequest' })

export type GetConnectionRequest = Static<typeof GetConnectionRequestSchema>

export const PostToConnectionRequestSchema = Type.Object(
  {
    Data: Type.Intersect([
      DataSchema,
      Type.Any({
        description: 'The data to be sent to the client specified by its connection id.',
      }),
    ]),
  },
  { ref: 'PostToConnectionRequest' },
)

export type PostToConnectionRequest = Static<typeof PostToConnectionRequestSchema>

export const XAmzContentSha256ParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzDateParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzAlgorithmParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzCredentialParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSecurityTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSignatureParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSignedHeadersParamsSchema = resolver(toStandardSchemaV1(Type.String()))

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
