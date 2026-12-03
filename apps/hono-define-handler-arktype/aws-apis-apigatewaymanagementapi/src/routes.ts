import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const GoneExceptionSchema = type('unknown')

export type GoneException = typeof GoneExceptionSchema.infer

export const LimitExceededExceptionSchema = type('unknown')

export type LimitExceededException = typeof LimitExceededExceptionSchema.infer

export const ForbiddenExceptionSchema = type('unknown')

export type ForbiddenException = typeof ForbiddenExceptionSchema.infer

export const TimestampIso8601Schema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type TimestampIso8601 = typeof TimestampIso8601Schema.infer

export const StringSchema = type('string')

export type String = typeof StringSchema.infer

export const IdentitySchema = type({
  SourceIp: type(StringSchema).and(
    type('unknown').describe(
      'The source IP address of the TCP connection making the request to API Gateway.',
    ),
  ),
  UserAgent: type(StringSchema).and(type('unknown').describe('The User Agent of the API caller.')),
})

export type Identity = typeof IdentitySchema.infer

export const GetConnectionResponseSchema = type({
  'ConnectedAt?': type(TimestampIso8601Schema).and(
    type('unknown').describe(
      'The time in ISO 8601 format for when the connection was established.',
    ),
  ),
  'Identity?': type(IdentitySchema).and('unknown'),
  'LastActiveAt?': type(TimestampIso8601Schema).and(
    type('unknown').describe(
      'The time in ISO 8601 format for when the connection was last active.',
    ),
  ),
})

export type GetConnectionResponse = typeof GetConnectionResponseSchema.infer

export const PayloadTooLargeExceptionSchema = type('unknown')

export type PayloadTooLargeException = typeof PayloadTooLargeExceptionSchema.infer

export const DataSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 131072 || ctx.mustBe('at most 131072 characters'))
  .describe('The data to be sent to the client specified by its connection id.')

export type Data = typeof DataSchema.infer

export const DeleteConnectionRequestSchema = type({})

export type DeleteConnectionRequest = typeof DeleteConnectionRequestSchema.infer

export const GetConnectionRequestSchema = type({})

export type GetConnectionRequest = typeof GetConnectionRequestSchema.infer

export const PostToConnectionRequestSchema = type({
  Data: type(DataSchema).and(
    type('unknown').describe('The data to be sent to the client specified by its connection id.'),
  ),
})

export type PostToConnectionRequest = typeof PostToConnectionRequestSchema.infer

export const XAmzContentSha256ParamsSchema = type('string')
export const XAmzDateParamsSchema = type('string')
export const XAmzAlgorithmParamsSchema = type('string')
export const XAmzCredentialParamsSchema = type('string')
export const XAmzSecurityTokenParamsSchema = type('string')
export const XAmzSignatureParamsSchema = type('string')
export const XAmzSignedHeadersParamsSchema = type('string')

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const getConnectionsConnectionIdHandler = defineHandler({
  param: { '~standard': type({ connectionId: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetConnectionResponseSchema['~standard'] },
})

export const postConnectionsConnectionIdHandler = defineHandler({
  param: { '~standard': type({ connectionId: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      Data: type('string')
        .narrow(
          (data, ctx) => [...data].length <= 131072 || ctx.mustBe('at most 131072 characters'),
        )
        .describe('The data to be sent to the client specified by its connection id.'),
    })['~standard'],
  },
})

export const deleteConnectionsConnectionIdHandler = defineHandler({
  param: { '~standard': type({ connectionId: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})
