import { Type, type Static } from 'typebox'

export const GoneExceptionSchema = Type.Any()

export type GoneException = Static<typeof GoneExceptionSchema>

export const LimitExceededExceptionSchema = Type.Any()

export type LimitExceededException = Static<typeof LimitExceededExceptionSchema>

export const ForbiddenExceptionSchema = Type.Any()

export type ForbiddenException = Static<typeof ForbiddenExceptionSchema>

export const TimestampIso8601Schema = Type.String({ format: 'date-time' })

export type TimestampIso8601 = Static<typeof TimestampIso8601Schema>

export const StringSchema = Type.String()

export type String = Static<typeof StringSchema>

export const IdentitySchema = Type.Object({
  SourceIp: Type.Intersect([
    StringSchema,
    Type.Any({
      description: 'The source IP address of the TCP connection making the request to API Gateway.',
    }),
  ]),
  UserAgent: Type.Intersect([
    StringSchema,
    Type.Any({ description: 'The User Agent of the API caller.' }),
  ]),
})

export type Identity = Static<typeof IdentitySchema>

export const GetConnectionResponseSchema = Type.Object({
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
})

export type GetConnectionResponse = Static<typeof GetConnectionResponseSchema>

export const PayloadTooLargeExceptionSchema = Type.Any()

export type PayloadTooLargeException = Static<typeof PayloadTooLargeExceptionSchema>

export const DataSchema = Type.String({
  maxLength: 131072,
  description: 'The data to be sent to the client specified by its connection id.',
})

export type Data = Static<typeof DataSchema>

export const DeleteConnectionRequestSchema = Type.Object({})

export type DeleteConnectionRequest = Static<typeof DeleteConnectionRequestSchema>

export const GetConnectionRequestSchema = Type.Object({})

export type GetConnectionRequest = Static<typeof GetConnectionRequestSchema>

export const PostToConnectionRequestSchema = Type.Object({
  Data: Type.Intersect([
    DataSchema,
    Type.Any({ description: 'The data to be sent to the client specified by its connection id.' }),
  ]),
})

export type PostToConnectionRequest = Static<typeof PostToConnectionRequestSchema>

export const XAmzContentSha256ParamsSchema = Type.String()
export const XAmzDateParamsSchema = Type.String()
export const XAmzAlgorithmParamsSchema = Type.String()
export const XAmzCredentialParamsSchema = Type.String()
export const XAmzSecurityTokenParamsSchema = Type.String()
export const XAmzSignatureParamsSchema = Type.String()
export const XAmzSignedHeadersParamsSchema = Type.String()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
