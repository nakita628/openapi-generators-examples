import { t } from 'elysia'

export const AdhocprofilesV1AdHocProfilesDiffRequestSchema = t.Object(
  {
    leftId: t.Optional(t.String({ title: 'left_id' })),
    rightId: t.Optional(t.String({ title: 'right_id' })),
    profileType: t.Optional(t.Union([t.String({ title: 'profile_type' }), t.Null()])),
    maxNodes: t.Optional(
      t.Union([
        t.Union([
          t.Integer({ format: 'int64', maximum: 9007199254740991, title: 'max_nodes' }),
          t.String({ title: 'max_nodes' }),
        ]),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false, title: 'AdHocProfilesDiffRequest' },
)

export const AdhocprofilesV1AdHocProfilesDiffResponseSchema = t.Object(
  {
    profileTypes: t.Optional(t.Array(t.String(), { title: 'profile_types' })),
    flamebearerProfile: t.Optional(t.String({ title: 'flamebearer_profile' })),
  },
  { additionalProperties: false, title: 'AdHocProfilesDiffResponse' },
)

export const AdhocprofilesV1AdHocProfilesGetRequestSchema = t.Object(
  {
    id: t.Optional(t.String({ title: 'id', description: 'The unique identifier of the profile.' })),
    profileType: t.Optional(
      t.Union([
        t.String({
          title: 'profile_type',
          description:
            'The desired profile type (e.g., cpu, samples) for the returned flame graph. If omitted the first profile is returned.',
        }),
        t.Null(),
      ]),
    ),
    maxNodes: t.Optional(
      t.Union([
        t.Union([
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            title: 'max_nodes',
            description: 'Max nodes can be used to truncate the response.',
          }),
          t.String({
            title: 'max_nodes',
            description: 'Max nodes can be used to truncate the response.',
          }),
        ]),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false, title: 'AdHocProfilesGetRequest' },
)

export const AdhocprofilesV1AdHocProfilesGetResponseSchema = t.Object(
  {
    id: t.Optional(t.String({ title: 'id' })),
    name: t.Optional(t.String({ title: 'name' })),
    uploadedAt: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          title: 'uploaded_at',
          description: 'timestamp in milliseconds',
        }),
        t.String({ title: 'uploaded_at', description: 'timestamp in milliseconds' }),
      ]),
    ),
    profileType: t.Optional(t.String({ title: 'profile_type' })),
    profileTypes: t.Optional(
      t.Array(t.String(), {
        title: 'profile_types',
        description:
          'Some profiles formats (like pprof) can contain multiple profile (sample) types inside. One of these can be passed\n in the Get request using the profile_type field.',
      }),
    ),
    flamebearerProfile: t.Optional(t.String({ title: 'flamebearer_profile' })),
  },
  { additionalProperties: false, title: 'AdHocProfilesGetResponse' },
)

export const AdhocprofilesV1AdHocProfilesListRequestSchema = t.Object(
  {},
  { additionalProperties: false, title: 'AdHocProfilesListRequest' },
)

export const AdhocprofilesV1AdHocProfilesProfileMetadataSchema = t.Object(
  {
    id: t.Optional(t.String({ title: 'id' })),
    name: t.Optional(t.String({ title: 'name' })),
    uploadedAt: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          title: 'uploaded_at',
          description: 'timestamp in milliseconds',
        }),
        t.String({ title: 'uploaded_at', description: 'timestamp in milliseconds' }),
      ]),
    ),
  },
  { additionalProperties: false, title: 'AdHocProfilesProfileMetadata' },
)

export const AdhocprofilesV1AdHocProfilesListResponseSchema = t.Object(
  {
    profiles: t.Optional(
      t.Array(AdhocprofilesV1AdHocProfilesProfileMetadataSchema, { title: 'profiles' }),
    ),
  },
  { additionalProperties: false, title: 'AdHocProfilesListResponse' },
)

export const AdhocprofilesV1AdHocProfilesUploadRequestSchema = t.Object(
  {
    name: t.Optional(
      t.String({
        title: 'name',
        description:
          'This is typically the file name and it serves as a human readable name for the profile.',
      }),
    ),
    profile: t.Optional(
      t.String({
        title: 'profile',
        description:
          'This is the profile encoded in base64. The supported formats are pprof, json, collapsed and perf-script.',
      }),
    ),
    maxNodes: t.Optional(
      t.Union([
        t.Union([
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            title: 'max_nodes',
            description: 'Max nodes can be used to truncate the response.',
          }),
          t.String({
            title: 'max_nodes',
            description: 'Max nodes can be used to truncate the response.',
          }),
        ]),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false, title: 'AdHocProfilesUploadRequest' },
)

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
