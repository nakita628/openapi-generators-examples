import { Type, type Static } from 'typebox'

export const AdhocprofilesV1AdHocProfilesDiffRequestSchema = Type.Object(
  {
    leftId: Type.Optional(Type.String()),
    rightId: Type.Optional(Type.String()),
    profileType: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    maxNodes: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'adhocprofiles.v1.AdHocProfilesDiffRequest', additionalProperties: false },
)

export type AdhocprofilesV1AdHocProfilesDiffRequest = Static<
  typeof AdhocprofilesV1AdHocProfilesDiffRequestSchema
>

export const AdhocprofilesV1AdHocProfilesDiffResponseSchema = Type.Object(
  {
    profileTypes: Type.Optional(Type.Array(Type.String())),
    flamebearerProfile: Type.Optional(Type.String()),
  },
  { ref: 'adhocprofiles.v1.AdHocProfilesDiffResponse', additionalProperties: false },
)

export type AdhocprofilesV1AdHocProfilesDiffResponse = Static<
  typeof AdhocprofilesV1AdHocProfilesDiffResponseSchema
>

export const AdhocprofilesV1AdHocProfilesGetRequestSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ description: 'The unique identifier of the profile.' })),
    profileType: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The desired profile type (e.g., cpu, samples) for the returned flame graph. If omitted the first profile is returned.',
        }),
        Type.Null(),
      ]),
    ),
    maxNodes: Type.Optional(
      Type.Union([
        Type.String({ description: 'Max nodes can be used to truncate the response.' }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'adhocprofiles.v1.AdHocProfilesGetRequest', additionalProperties: false },
)

export type AdhocprofilesV1AdHocProfilesGetRequest = Static<
  typeof AdhocprofilesV1AdHocProfilesGetRequestSchema
>

export const AdhocprofilesV1AdHocProfilesGetResponseSchema = Type.Object(
  {
    id: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    uploadedAt: Type.Optional(Type.String({ description: 'timestamp in milliseconds' })),
    profileType: Type.Optional(Type.String()),
    profileTypes: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Some profiles formats (like pprof) can contain multiple profile (sample) types inside. One of these can be passed\n in the Get request using the profile_type field.',
      }),
    ),
    flamebearerProfile: Type.Optional(Type.String()),
  },
  { ref: 'adhocprofiles.v1.AdHocProfilesGetResponse', additionalProperties: false },
)

export type AdhocprofilesV1AdHocProfilesGetResponse = Static<
  typeof AdhocprofilesV1AdHocProfilesGetResponseSchema
>

export const AdhocprofilesV1AdHocProfilesListRequestSchema = Type.Object(
  {},
  { ref: 'adhocprofiles.v1.AdHocProfilesListRequest', additionalProperties: false },
)

export type AdhocprofilesV1AdHocProfilesListRequest = Static<
  typeof AdhocprofilesV1AdHocProfilesListRequestSchema
>

export const AdhocprofilesV1AdHocProfilesProfileMetadataSchema = Type.Object(
  {
    id: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    uploadedAt: Type.Optional(Type.String({ description: 'timestamp in milliseconds' })),
  },
  { ref: 'adhocprofiles.v1.AdHocProfilesProfileMetadata', additionalProperties: false },
)

export type AdhocprofilesV1AdHocProfilesProfileMetadata = Static<
  typeof AdhocprofilesV1AdHocProfilesProfileMetadataSchema
>

export const AdhocprofilesV1AdHocProfilesListResponseSchema = Type.Object(
  { profiles: Type.Optional(Type.Array(AdhocprofilesV1AdHocProfilesProfileMetadataSchema)) },
  { ref: 'adhocprofiles.v1.AdHocProfilesListResponse', additionalProperties: false },
)

export type AdhocprofilesV1AdHocProfilesListResponse = Static<
  typeof AdhocprofilesV1AdHocProfilesListResponseSchema
>

export const AdhocprofilesV1AdHocProfilesUploadRequestSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description:
          'This is typically the file name and it serves as a human readable name for the profile.',
      }),
    ),
    profile: Type.Optional(
      Type.String({
        description:
          'This is the profile encoded in base64. The supported formats are pprof, json, collapsed and perf-script.',
      }),
    ),
    maxNodes: Type.Optional(
      Type.Union([
        Type.String({ description: 'Max nodes can be used to truncate the response.' }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'adhocprofiles.v1.AdHocProfilesUploadRequest', additionalProperties: false },
)

export type AdhocprofilesV1AdHocProfilesUploadRequest = Static<
  typeof AdhocprofilesV1AdHocProfilesUploadRequestSchema
>

export const ConnectProtocolVersionSchema = Type.Literal(1, {
  ref: 'connect-protocol-version',
  description: 'Define the version of the Connect protocol',
})

export type ConnectProtocolVersion = Static<typeof ConnectProtocolVersionSchema>

export const ConnectTimeoutHeaderSchema = Type.Number({
  ref: 'connect-timeout-header',
  description: 'Define the timeout, in ms',
})

export type ConnectTimeoutHeader = Static<typeof ConnectTimeoutHeaderSchema>

export const ConnectErrorDetailsAnySchema = Type.Object(
  {
    type: Type.Optional(
      Type.String({
        description:
          'A URL that acts as a globally unique identifier for the type of the serialized message. For example: `type.googleapis.com/google.rpc.ErrorInfo`. This is used to determine the schema of the data in the `value` field and is the discriminator for the `debug` field.',
      }),
    ),
    value: Type.Optional(
      Type.String({
        description:
          'The Protobuf message, serialized as bytes and base64-encoded. The specific message type is identified by the `type` field.',
      }),
    ),
    debug: Type.Optional(
      Type.Union([Type.Any({ description: 'Detailed error information.' })], {
        description:
          "Deserialized error detail payload. The 'type' field indicates the schema. This field is for easier debugging and should not be relied upon for application logic.",
      }),
    ),
  },
  {
    ref: 'connect.error_details.Any',
    description:
      'Contains an arbitrary serialized message along with a @type that describes the type of the serialized message, with an additional debug field for ConnectRPC error details.',
  },
)

export type ConnectErrorDetailsAny = Static<typeof ConnectErrorDetailsAnySchema>

export const ConnectErrorSchema = Type.Object(
  {
    code: Type.Optional(
      Type.Union(
        [
          Type.Literal('canceled'),
          Type.Literal('unknown'),
          Type.Literal('invalid_argument'),
          Type.Literal('deadline_exceeded'),
          Type.Literal('not_found'),
          Type.Literal('already_exists'),
          Type.Literal('permission_denied'),
          Type.Literal('resource_exhausted'),
          Type.Literal('failed_precondition'),
          Type.Literal('aborted'),
          Type.Literal('out_of_range'),
          Type.Literal('unimplemented'),
          Type.Literal('internal'),
          Type.Literal('unavailable'),
          Type.Literal('data_loss'),
          Type.Literal('unauthenticated'),
        ],
        {
          description:
            'The status code, which should be an enum value of [google.rpc.Code][google.rpc.Code].',
          examples: ['not_found'],
        },
      ),
    ),
    message: Type.Optional(
      Type.String({
        description:
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the [google.rpc.Status.details][google.rpc.Status.details] field, or localized by the client.',
      }),
    ),
    details: Type.Optional(
      Type.Array(ConnectErrorDetailsAnySchema, {
        description:
          'A list of messages that carry the error details. There is no limit on the number of messages.',
      }),
    ),
  },
  {
    ref: 'connect.error',
    description:
      'Error type returned by Connect: https://connectrpc.com/docs/go/errors/#http-representation',
  },
)

export type ConnectError = Static<typeof ConnectErrorSchema>
