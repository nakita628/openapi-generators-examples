import * as v from 'valibot'

export const ConnectProtocolVersionSchema = v.pipe(
  v.pipe(v.literal(1), v.description('Define the version of the Connect protocol')),
  v.metadata({ ref: 'connect-protocol-version' }),
)

export type ConnectProtocolVersion = v.InferOutput<typeof ConnectProtocolVersionSchema>

export const ConnectTimeoutHeaderSchema = v.pipe(
  v.pipe(v.number(), v.description('Define the timeout, in ms')),
  v.metadata({ ref: 'connect-timeout-header' }),
)

export type ConnectTimeoutHeader = v.InferOutput<typeof ConnectTimeoutHeaderSchema>

export const ConnectErrorDetailsAnySchema = v.pipe(
  v.pipe(
    v.partial(
      v.looseObject({
        type: v.pipe(
          v.string(),
          v.description(
            'A URL that acts as a globally unique identifier for the type of the serialized message. For example: `type.googleapis.com/google.rpc.ErrorInfo`. This is used to determine the schema of the data in the `value` field and is the discriminator for the `debug` field.',
          ),
        ),
        value: v.pipe(
          v.file(),
          v.description(
            'The Protobuf message, serialized as bytes and base64-encoded. The specific message type is identified by the `type` field.',
          ),
        ),
        debug: v.pipe(
          v.variant('type', [v.pipe(v.any(), v.description('Detailed error information.'))]),
          v.description(
            "Deserialized error detail payload. The 'type' field indicates the schema. This field is for easier debugging and should not be relied upon for application logic.",
          ),
        ),
      }),
    ),
    v.description(
      'Contains an arbitrary serialized message along with a @type that describes the type of the serialized message, with an additional debug field for ConnectRPC error details.',
    ),
  ),
  v.metadata({ ref: 'connect.error_details.Any' }),
)

export type ConnectErrorDetailsAny = v.InferOutput<typeof ConnectErrorDetailsAnySchema>

export const ConnectErrorSchema = v.pipe(
  v.pipe(
    v.partial(
      v.looseObject({
        code: v.pipe(
          v.picklist([
            'canceled',
            'unknown',
            'invalid_argument',
            'deadline_exceeded',
            'not_found',
            'already_exists',
            'permission_denied',
            'resource_exhausted',
            'failed_precondition',
            'aborted',
            'out_of_range',
            'unimplemented',
            'internal',
            'unavailable',
            'data_loss',
            'unauthenticated',
          ]),
          v.description(
            'The status code, which should be an enum value of [google.rpc.Code][google.rpc.Code].',
          ),
          v.metadata({ examples: ['not_found'] }),
        ),
        message: v.pipe(
          v.string(),
          v.description(
            'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the [google.rpc.Status.details][google.rpc.Status.details] field, or localized by the client.',
          ),
        ),
        details: v.pipe(
          v.array(ConnectErrorDetailsAnySchema),
          v.description(
            'A list of messages that carry the error details. There is no limit on the number of messages.',
          ),
        ),
      }),
    ),
    v.description(
      'Error type returned by Connect: https://connectrpc.com/docs/go/errors/#http-representation',
    ),
  ),
  v.metadata({ ref: 'connect.error' }),
)

export type ConnectError = v.InferOutput<typeof ConnectErrorSchema>

export const MetastoreV1DeleteTenantRequestSchema = v.pipe(
  v.partial(v.strictObject({ tenantId: v.string() })),
  v.metadata({ ref: 'metastore.v1.DeleteTenantRequest' }),
)

export type MetastoreV1DeleteTenantRequest = v.InferOutput<
  typeof MetastoreV1DeleteTenantRequestSchema
>

export const MetastoreV1DeleteTenantResponseSchema = v.pipe(
  v.partial(v.strictObject({})),
  v.metadata({ ref: 'metastore.v1.DeleteTenantResponse' }),
)

export type MetastoreV1DeleteTenantResponse = v.InferOutput<
  typeof MetastoreV1DeleteTenantResponseSchema
>

export const MetastoreV1GetTenantRequestSchema = v.pipe(
  v.partial(v.strictObject({ tenantId: v.string() })),
  v.metadata({ ref: 'metastore.v1.GetTenantRequest' }),
)

export type MetastoreV1GetTenantRequest = v.InferOutput<typeof MetastoreV1GetTenantRequestSchema>

export const MetastoreV1TenantStatsSchema = v.pipe(
  v.partial(
    v.strictObject({
      dataIngested: v.pipe(
        v.boolean(),
        v.description('Whether we received any data at any time in the past.'),
      ),
      oldestProfileTime: v.pipe(
        v.union([
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.string(),
        ]),
        v.description('Milliseconds since epoch.'),
      ),
      newestProfileTime: v.pipe(
        v.union([
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.string(),
        ]),
        v.description('Milliseconds since epoch.'),
      ),
    }),
  ),
  v.metadata({ ref: 'metastore.v1.TenantStats' }),
)

export type MetastoreV1TenantStats = v.InferOutput<typeof MetastoreV1TenantStatsSchema>

export const MetastoreV1GetTenantResponseSchema = v.pipe(
  v.partial(v.strictObject({ stats: MetastoreV1TenantStatsSchema })),
  v.metadata({ ref: 'metastore.v1.GetTenantResponse' }),
)

export type MetastoreV1GetTenantResponse = v.InferOutput<typeof MetastoreV1GetTenantResponseSchema>

export const MetastoreV1GetTenantsRequestSchema = v.pipe(
  v.partial(v.strictObject({})),
  v.metadata({ ref: 'metastore.v1.GetTenantsRequest' }),
)

export type MetastoreV1GetTenantsRequest = v.InferOutput<typeof MetastoreV1GetTenantsRequestSchema>

export const MetastoreV1GetTenantsResponseSchema = v.pipe(
  v.partial(v.strictObject({ tenantIds: v.array(v.string()) })),
  v.metadata({ ref: 'metastore.v1.GetTenantsResponse' }),
)

export type MetastoreV1GetTenantsResponse = v.InferOutput<
  typeof MetastoreV1GetTenantsResponseSchema
>
