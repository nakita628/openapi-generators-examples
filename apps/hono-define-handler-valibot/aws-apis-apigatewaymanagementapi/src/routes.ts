import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const GoneExceptionSchema = v.any()

export type GoneException = v.InferOutput<typeof GoneExceptionSchema>

export const LimitExceededExceptionSchema = v.any()

export type LimitExceededException = v.InferOutput<typeof LimitExceededExceptionSchema>

export const ForbiddenExceptionSchema = v.any()

export type ForbiddenException = v.InferOutput<typeof ForbiddenExceptionSchema>

export const TimestampIso8601Schema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type TimestampIso8601 = v.InferOutput<typeof TimestampIso8601Schema>

export const StringSchema = v.string()

export type String = v.InferOutput<typeof StringSchema>

export const IdentitySchema = v.object({
  SourceIp: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        'The source IP address of the TCP connection making the request to API Gateway.',
      ),
    ),
  ]),
  UserAgent: v.intersect([
    StringSchema,
    v.pipe(v.any(), v.description('The User Agent of the API caller.')),
  ]),
})

export type Identity = v.InferOutput<typeof IdentitySchema>

export const GetConnectionResponseSchema = v.partial(
  v.object({
    ConnectedAt: v.intersect([
      TimestampIso8601Schema,
      v.pipe(
        v.any(),
        v.description('The time in ISO 8601 format for when the connection was established.'),
      ),
    ]),
    Identity: v.intersect([IdentitySchema, v.any()]),
    LastActiveAt: v.intersect([
      TimestampIso8601Schema,
      v.pipe(
        v.any(),
        v.description('The time in ISO 8601 format for when the connection was last active.'),
      ),
    ]),
  }),
)

export type GetConnectionResponse = v.InferOutput<typeof GetConnectionResponseSchema>

export const PayloadTooLargeExceptionSchema = v.any()

export type PayloadTooLargeException = v.InferOutput<typeof PayloadTooLargeExceptionSchema>

export const DataSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(131072)),
  v.description('The data to be sent to the client specified by its connection id.'),
)

export type Data = v.InferOutput<typeof DataSchema>

export const DeleteConnectionRequestSchema = v.partial(v.object({}))

export type DeleteConnectionRequest = v.InferOutput<typeof DeleteConnectionRequestSchema>

export const GetConnectionRequestSchema = v.partial(v.object({}))

export type GetConnectionRequest = v.InferOutput<typeof GetConnectionRequestSchema>

export const PostToConnectionRequestSchema = v.object({
  Data: v.intersect([
    DataSchema,
    v.pipe(
      v.any(),
      v.description('The data to be sent to the client specified by its connection id.'),
    ),
  ]),
})

export type PostToConnectionRequest = v.InferOutput<typeof PostToConnectionRequestSchema>

export const XAmzContentSha256ParamsSchema = v.string()
export const XAmzDateParamsSchema = v.string()
export const XAmzAlgorithmParamsSchema = v.string()
export const XAmzCredentialParamsSchema = v.string()
export const XAmzSecurityTokenParamsSchema = v.string()
export const XAmzSignatureParamsSchema = v.string()
export const XAmzSignedHeadersParamsSchema = v.string()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const getConnectionsConnectionIdHandler = defineHandler({
  param: v.object({ connectionId: v.string() }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: GetConnectionResponseSchema,
})

export const postConnectionsConnectionIdHandler = defineHandler({
  param: v.object({ connectionId: v.string() }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    Data: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(131072)),
      v.description('The data to be sent to the client specified by its connection id.'),
    ),
  }),
})

export const deleteConnectionsConnectionIdHandler = defineHandler({
  param: v.object({ connectionId: v.string() }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})
