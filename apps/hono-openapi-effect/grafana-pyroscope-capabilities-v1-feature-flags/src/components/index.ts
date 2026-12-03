import { Schema } from 'effect'

export const CapabilitiesV1FeatureFlagSchema = Schema.StructWithRest(
  Schema.Struct({
    name: Schema.optionalKey(
      Schema.String.annotate({ description: 'Name of the feature, please use lower camel case.' }),
    ),
    enabled: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Wether the feature flag is enabled or disabled.' }),
    ),
    description: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Optional description of the feature flag.',
      }),
    ),
    documentationUrl: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Optional URL to the documentation page of the feature flag.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['name', 'enabled', 'description', 'documentationUrl'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'FeatureParameters contains the per feature flag parameters.' })
  .annotate({ identifier: 'capabilities.v1.FeatureFlag' })

export type CapabilitiesV1FeatureFlag = Schema.Schema.Type<typeof CapabilitiesV1FeatureFlagSchema>

export const CapabilitiesV1GetFeatureFlagsRequestSchema = Schema.StructWithRest(Schema.Struct({}), [
  Schema.Record(Schema.String, Schema.Unknown),
])
  .check(Schema.makeFilter((input) => Object.keys(input).length === 0))
  .annotate({ identifier: 'capabilities.v1.GetFeatureFlagsRequest' })

export type CapabilitiesV1GetFeatureFlagsRequest = Schema.Schema.Type<
  typeof CapabilitiesV1GetFeatureFlagsRequestSchema
>

export const CapabilitiesV1GetFeatureFlagsResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    featureFlags: Schema.optionalKey(
      Schema.Array(CapabilitiesV1FeatureFlagSchema).annotate({
        description: 'Map containing all features, also disable features are returned',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['featureFlags'].includes(key))),
  )
  .annotate({ identifier: 'capabilities.v1.GetFeatureFlagsResponse' })

export type CapabilitiesV1GetFeatureFlagsResponse = Schema.Schema.Type<
  typeof CapabilitiesV1GetFeatureFlagsResponseSchema
>

export const ConnectProtocolVersionSchema = Schema.Literal(1)
  .annotate({ description: 'Define the version of the Connect protocol' })
  .annotate({ identifier: 'connect-protocol-version' })

export type ConnectProtocolVersion = Schema.Schema.Type<typeof ConnectProtocolVersionSchema>

export const ConnectTimeoutHeaderSchema = Schema.Number.annotate({
  description: 'Define the timeout, in ms',
}).annotate({ identifier: 'connect-timeout-header' })

export type ConnectTimeoutHeader = Schema.Schema.Type<typeof ConnectTimeoutHeaderSchema>

export const ConnectErrorDetailsAnySchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A URL that acts as a globally unique identifier for the type of the serialized message. For example: `type.googleapis.com/google.rpc.ErrorInfo`. This is used to determine the schema of the data in the `value` field and is the discriminator for the `debug` field.',
    }),
  ),
  value: Schema.optionalKey(
    Schema.instanceOf(File).annotate({
      description:
        'The Protobuf message, serialized as bytes and base64-encoded. The specific message type is identified by the `type` field.',
    }),
  ),
  debug: Schema.optionalKey(
    Schema.Union([
      Schema.Unknown.annotate({ description: 'Detailed error information.' }),
    ]).annotate({
      description:
        "Deserialized error detail payload. The 'type' field indicates the schema. This field is for easier debugging and should not be relied upon for application logic.",
    }),
  ),
})
  .annotate({
    description:
      'Contains an arbitrary serialized message along with a @type that describes the type of the serialized message, with an additional debug field for ConnectRPC error details.',
  })
  .annotate({ identifier: 'connect.error_details.Any' })

export type ConnectErrorDetailsAny = Schema.Schema.Type<typeof ConnectErrorDetailsAnySchema>

export const ConnectErrorSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({
      description:
        'The status code, which should be an enum value of [google.rpc.Code][google.rpc.Code].',
      jsonSchemaExamples: ['not_found'],
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the [google.rpc.Status.details][google.rpc.Status.details] field, or localized by the client.',
    }),
  ),
  details: Schema.optionalKey(
    Schema.Array(ConnectErrorDetailsAnySchema).annotate({
      description:
        'A list of messages that carry the error details. There is no limit on the number of messages.',
    }),
  ),
})
  .annotate({
    description:
      'Error type returned by Connect: https://connectrpc.com/docs/go/errors/#http-representation',
  })
  .annotate({ identifier: 'connect.error' })

export type ConnectError = Schema.Schema.Type<typeof ConnectErrorSchema>
