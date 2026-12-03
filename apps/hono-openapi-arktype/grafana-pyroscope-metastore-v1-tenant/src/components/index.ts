import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const ConnectProtocolVersionSchema = type('1')
  .describe('Define the version of the Connect protocol')
  .configure({ ref: 'connect-protocol-version' })

export type ConnectProtocolVersion = typeof ConnectProtocolVersionSchema.infer

export const ConnectTimeoutHeaderSchema = type('number')
  .describe('Define the timeout, in ms')
  .configure({ ref: 'connect-timeout-header' })

export type ConnectTimeoutHeader = typeof ConnectTimeoutHeaderSchema.infer

export const ConnectErrorDetailsAnySchema = type({
  'type?': type('string').describe(
    'A URL that acts as a globally unique identifier for the type of the serialized message. For example: `type.googleapis.com/google.rpc.ErrorInfo`. This is used to determine the schema of the data in the `value` field and is the discriminator for the `debug` field.',
  ),
  'value?': type('File').describe(
    'The Protobuf message, serialized as bytes and base64-encoded. The specific message type is identified by the `type` field.',
  ),
  'debug?': type('unknown')
    .describe('Detailed error information.')
    .describe(
      "Deserialized error detail payload. The 'type' field indicates the schema. This field is for easier debugging and should not be relied upon for application logic.",
    ),
  '+': 'delete',
})
  .describe(
    'Contains an arbitrary serialized message along with a @type that describes the type of the serialized message, with an additional debug field for ConnectRPC error details.',
  )
  .configure({ ref: 'connect.error_details.Any' })

export type ConnectErrorDetailsAny = typeof ConnectErrorDetailsAnySchema.infer

export const ConnectErrorSchema = type({
  'code?': type(
    "'canceled' | 'unknown' | 'invalid_argument' | 'deadline_exceeded' | 'not_found' | 'already_exists' | 'permission_denied' | 'resource_exhausted' | 'failed_precondition' | 'aborted' | 'out_of_range' | 'unimplemented' | 'internal' | 'unavailable' | 'data_loss' | 'unauthenticated'",
  ).describe(
    'The status code, which should be an enum value of [google.rpc.Code][google.rpc.Code].',
  ),
  'message?': type('string').describe(
    'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the [google.rpc.Status.details][google.rpc.Status.details] field, or localized by the client.',
  ),
  'details?': type(ConnectErrorDetailsAnySchema)
    .array()
    .describe(
      'A list of messages that carry the error details. There is no limit on the number of messages.',
    ),
  '+': 'delete',
})
  .describe(
    'Error type returned by Connect: https://connectrpc.com/docs/go/errors/#http-representation',
  )
  .configure({ ref: 'connect.error' })

export type ConnectError = typeof ConnectErrorSchema.infer

export const MetastoreV1DeleteTenantRequestSchema = type({
  'tenantId?': 'string',
  '+': 'reject',
}).configure({ ref: 'metastore.v1.DeleteTenantRequest' })

export type MetastoreV1DeleteTenantRequest = typeof MetastoreV1DeleteTenantRequestSchema.infer

export const MetastoreV1DeleteTenantResponseSchema = type({ '+': 'reject' }).configure({
  ref: 'metastore.v1.DeleteTenantResponse',
})

export type MetastoreV1DeleteTenantResponse = typeof MetastoreV1DeleteTenantResponseSchema.infer

export const MetastoreV1GetTenantRequestSchema = type({
  'tenantId?': 'string',
  '+': 'reject',
}).configure({ ref: 'metastore.v1.GetTenantRequest' })

export type MetastoreV1GetTenantRequest = typeof MetastoreV1GetTenantRequestSchema.infer

export const MetastoreV1TenantStatsSchema = type({
  'dataIngested?': type('boolean').describe(
    'Whether we received any data at any time in the past.',
  ),
  'oldestProfileTime?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('string')
    .describe('Milliseconds since epoch.'),
  'newestProfileTime?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('string')
    .describe('Milliseconds since epoch.'),
  '+': 'reject',
}).configure({ ref: 'metastore.v1.TenantStats' })

export type MetastoreV1TenantStats = typeof MetastoreV1TenantStatsSchema.infer

export const MetastoreV1GetTenantResponseSchema = type({
  'stats?': MetastoreV1TenantStatsSchema,
  '+': 'reject',
}).configure({ ref: 'metastore.v1.GetTenantResponse' })

export type MetastoreV1GetTenantResponse = typeof MetastoreV1GetTenantResponseSchema.infer

export const MetastoreV1GetTenantsRequestSchema = type({ '+': 'reject' }).configure({
  ref: 'metastore.v1.GetTenantsRequest',
})

export type MetastoreV1GetTenantsRequest = typeof MetastoreV1GetTenantsRequestSchema.infer

export const MetastoreV1GetTenantsResponseSchema = type({
  'tenantIds?': 'string[]',
  '+': 'reject',
}).configure({ ref: 'metastore.v1.GetTenantsResponse' })

export type MetastoreV1GetTenantsResponse = typeof MetastoreV1GetTenantsResponseSchema.infer
