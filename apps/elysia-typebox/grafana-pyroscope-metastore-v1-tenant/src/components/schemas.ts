import { t } from 'elysia'

export const ConnectProtocolVersionSchema = t.Literal(1, {
  title: 'Connect-Protocol-Version',
  description: 'Define the version of the Connect protocol',
})

export const ConnectTimeoutHeaderSchema = t.Number({
  title: 'Connect-Timeout-Ms',
  description: 'Define the timeout, in ms',
})

export const ConnectErrorDetailsAnySchema = t.Object(
  {
    type: t.Optional(
      t.String({
        description:
          'A URL that acts as a globally unique identifier for the type of the serialized message. For example: `type.googleapis.com/google.rpc.ErrorInfo`. This is used to determine the schema of the data in the `value` field and is the discriminator for the `debug` field.',
      }),
    ),
    value: t.Optional(
      t.File({
        description:
          'The Protobuf message, serialized as bytes and base64-encoded. The specific message type is identified by the `type` field.',
      }),
    ),
    debug: t.Optional(t.Object({}, { title: 'Any', description: 'Detailed error information.' })),
  },
  {
    description:
      'Contains an arbitrary serialized message along with a @type that describes the type of the serialized message, with an additional debug field for ConnectRPC error details.',
  },
)

export const ConnectErrorSchema = t.Object(
  {
    code: t.Optional(
      t.UnionEnum(
        [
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
        ],
        {
          examples: ['not_found'],
          description:
            'The status code, which should be an enum value of [google.rpc.Code][google.rpc.Code].',
          default: undefined,
        },
      ),
    ),
    message: t.Optional(
      t.String({
        description:
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the [google.rpc.Status.details][google.rpc.Status.details] field, or localized by the client.',
      }),
    ),
    details: t.Optional(
      t.Array(ConnectErrorDetailsAnySchema, {
        description:
          'A list of messages that carry the error details. There is no limit on the number of messages.',
      }),
    ),
  },
  {
    title: 'Connect Error',
    description:
      'Error type returned by Connect: https://connectrpc.com/docs/go/errors/#http-representation',
  },
)

export const MetastoreV1DeleteTenantRequestSchema = t.Object(
  { tenantId: t.Optional(t.String({ title: 'tenant_id' })) },
  { additionalProperties: false, title: 'DeleteTenantRequest' },
)

export const MetastoreV1DeleteTenantResponseSchema = t.Object(
  {},
  { additionalProperties: false, title: 'DeleteTenantResponse' },
)

export const MetastoreV1GetTenantRequestSchema = t.Object(
  { tenantId: t.Optional(t.String({ title: 'tenant_id' })) },
  { additionalProperties: false, title: 'GetTenantRequest' },
)

export const MetastoreV1TenantStatsSchema = t.Object(
  {
    dataIngested: t.Optional(
      t.Boolean({
        title: 'data_ingested',
        description: 'Whether we received any data at any time in the past.',
      }),
    ),
    oldestProfileTime: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          title: 'oldest_profile_time',
          description: 'Milliseconds since epoch.',
        }),
        t.String({ title: 'oldest_profile_time', description: 'Milliseconds since epoch.' }),
      ]),
    ),
    newestProfileTime: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          title: 'newest_profile_time',
          description: 'Milliseconds since epoch.',
        }),
        t.String({ title: 'newest_profile_time', description: 'Milliseconds since epoch.' }),
      ]),
    ),
  },
  { additionalProperties: false, title: 'TenantStats' },
)

export const MetastoreV1GetTenantResponseSchema = t.Object(
  { stats: t.Optional(MetastoreV1TenantStatsSchema) },
  { additionalProperties: false, title: 'GetTenantResponse' },
)

export const MetastoreV1GetTenantsRequestSchema = t.Object(
  {},
  { additionalProperties: false, title: 'GetTenantsRequest' },
)

export const MetastoreV1GetTenantsResponseSchema = t.Object(
  { tenantIds: t.Optional(t.Array(t.String(), { title: 'tenant_ids' })) },
  { additionalProperties: false, title: 'GetTenantsResponse' },
)
