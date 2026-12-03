import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const GoneExceptionSchema = v.pipe(v.any(), v.metadata({ ref: 'GoneException' }))

export type GoneException = v.InferOutput<typeof GoneExceptionSchema>

export const LimitExceededExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'LimitExceededException' }),
)

export type LimitExceededException = v.InferOutput<typeof LimitExceededExceptionSchema>

export const ForbiddenExceptionSchema = v.pipe(v.any(), v.metadata({ ref: 'ForbiddenException' }))

export type ForbiddenException = v.InferOutput<typeof ForbiddenExceptionSchema>

export const TimestampIso8601Schema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.metadata({ ref: '__timestampIso8601' }),
)

export type TimestampIso8601 = v.InferOutput<typeof TimestampIso8601Schema>

export const StringSchema = v.pipe(v.string(), v.metadata({ ref: '__string' }))

export type String = v.InferOutput<typeof StringSchema>

export const IdentitySchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'Identity' }),
)

export type Identity = v.InferOutput<typeof IdentitySchema>

export const GetConnectionResponseSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'GetConnectionResponse' }),
)

export type GetConnectionResponse = v.InferOutput<typeof GetConnectionResponseSchema>

export const PayloadTooLargeExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'PayloadTooLargeException' }),
)

export type PayloadTooLargeException = v.InferOutput<typeof PayloadTooLargeExceptionSchema>

export const DataSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.maxCodePoints(131072)),
    v.description('The data to be sent to the client specified by its connection id.'),
  ),
  v.metadata({ ref: 'Data' }),
)

export type Data = v.InferOutput<typeof DataSchema>

export const DeleteConnectionRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteConnectionRequest' }),
)

export type DeleteConnectionRequest = v.InferOutput<typeof DeleteConnectionRequestSchema>

export const GetConnectionRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetConnectionRequest' }),
)

export type GetConnectionRequest = v.InferOutput<typeof GetConnectionRequestSchema>

export const PostToConnectionRequestSchema = v.pipe(
  v.object({
    Data: v.intersect([
      DataSchema,
      v.pipe(
        v.any(),
        v.description('The data to be sent to the client specified by its connection id.'),
      ),
    ]),
  }),
  v.metadata({ ref: 'PostToConnectionRequest' }),
)

export type PostToConnectionRequest = v.InferOutput<typeof PostToConnectionRequestSchema>

export const XAmzContentSha256ParamsSchema = resolver(v.string())
export const XAmzDateParamsSchema = resolver(v.string())
export const XAmzAlgorithmParamsSchema = resolver(v.string())
export const XAmzCredentialParamsSchema = resolver(v.string())
export const XAmzSecurityTokenParamsSchema = resolver(v.string())
export const XAmzSignatureParamsSchema = resolver(v.string())
export const XAmzSignedHeadersParamsSchema = resolver(v.string())

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
