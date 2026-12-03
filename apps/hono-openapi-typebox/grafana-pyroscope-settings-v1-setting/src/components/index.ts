import { Type, type Static } from 'typebox'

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

export const SettingsV1DeleteSettingsRequestSchema = Type.Object(
  { name: Type.Optional(Type.String()) },
  { ref: 'settings.v1.DeleteSettingsRequest', additionalProperties: false },
)

export type SettingsV1DeleteSettingsRequest = Static<typeof SettingsV1DeleteSettingsRequestSchema>

export const SettingsV1DeleteSettingsResponseSchema = Type.Object(
  {},
  { ref: 'settings.v1.DeleteSettingsResponse', additionalProperties: false },
)

export type SettingsV1DeleteSettingsResponse = Static<typeof SettingsV1DeleteSettingsResponseSchema>

export const SettingsV1GetSettingsRequestSchema = Type.Object(
  {},
  { ref: 'settings.v1.GetSettingsRequest', additionalProperties: false },
)

export type SettingsV1GetSettingsRequest = Static<typeof SettingsV1GetSettingsRequestSchema>

export const SettingsV1SettingSchema = Type.Object(
  {
    name: Type.Optional(Type.String()),
    value: Type.Optional(Type.String()),
    modifiedAt: Type.Optional(Type.String()),
  },
  { ref: 'settings.v1.Setting', additionalProperties: false },
)

export type SettingsV1Setting = Static<typeof SettingsV1SettingSchema>

export const SettingsV1GetSettingsResponseSchema = Type.Object(
  { settings: Type.Optional(Type.Array(SettingsV1SettingSchema)) },
  { ref: 'settings.v1.GetSettingsResponse', additionalProperties: false },
)

export type SettingsV1GetSettingsResponse = Static<typeof SettingsV1GetSettingsResponseSchema>

export const SettingsV1SetSettingsRequestSchema = Type.Object(
  { setting: Type.Optional(SettingsV1SettingSchema) },
  { ref: 'settings.v1.SetSettingsRequest', additionalProperties: false },
)

export type SettingsV1SetSettingsRequest = Static<typeof SettingsV1SetSettingsRequestSchema>

export const SettingsV1SetSettingsResponseSchema = Type.Object(
  { setting: Type.Optional(SettingsV1SettingSchema) },
  { ref: 'settings.v1.SetSettingsResponse', additionalProperties: false },
)

export type SettingsV1SetSettingsResponse = Static<typeof SettingsV1SetSettingsResponseSchema>
