import { Type, type Static } from 'typebox'

export const CapabilitiesV1FeatureFlagSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({ description: 'Name of the feature, please use lower camel case.' }),
    ),
    enabled: Type.Optional(
      Type.Boolean({ description: 'Wether the feature flag is enabled or disabled.' }),
    ),
    description: Type.Optional(
      Type.Union([
        Type.String({ description: 'Optional description of the feature flag.' }),
        Type.Null(),
      ]),
    ),
    documentationUrl: Type.Optional(
      Type.Union([
        Type.String({ description: 'Optional URL to the documentation page of the feature flag.' }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'capabilities.v1.FeatureFlag',
    additionalProperties: false,
    description: 'FeatureParameters contains the per feature flag parameters.',
  },
)

export type CapabilitiesV1FeatureFlag = Static<typeof CapabilitiesV1FeatureFlagSchema>

export const CapabilitiesV1GetFeatureFlagsRequestSchema = Type.Object(
  {},
  { ref: 'capabilities.v1.GetFeatureFlagsRequest', additionalProperties: false },
)

export type CapabilitiesV1GetFeatureFlagsRequest = Static<
  typeof CapabilitiesV1GetFeatureFlagsRequestSchema
>

export const CapabilitiesV1GetFeatureFlagsResponseSchema = Type.Object(
  {
    featureFlags: Type.Optional(
      Type.Array(CapabilitiesV1FeatureFlagSchema, {
        description: 'Map containing all features, also disable features are returned',
      }),
    ),
  },
  { ref: 'capabilities.v1.GetFeatureFlagsResponse', additionalProperties: false },
)

export type CapabilitiesV1GetFeatureFlagsResponse = Static<
  typeof CapabilitiesV1GetFeatureFlagsResponseSchema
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
