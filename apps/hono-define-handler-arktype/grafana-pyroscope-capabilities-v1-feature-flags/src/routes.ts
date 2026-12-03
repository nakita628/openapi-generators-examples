import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const CapabilitiesV1FeatureFlagSchema = type({
  'name?': type('string').describe('Name of the feature, please use lower camel case.'),
  'enabled?': type('boolean').describe('Wether the feature flag is enabled or disabled.'),
  'description?': type('string | null').describe('Optional description of the feature flag.'),
  'documentationUrl?': type('string | null').describe(
    'Optional URL to the documentation page of the feature flag.',
  ),
  '+': 'reject',
}).describe('FeatureParameters contains the per feature flag parameters.')

export type CapabilitiesV1FeatureFlag = typeof CapabilitiesV1FeatureFlagSchema.infer

export const CapabilitiesV1GetFeatureFlagsRequestSchema = type({ '+': 'reject' })

export type CapabilitiesV1GetFeatureFlagsRequest =
  typeof CapabilitiesV1GetFeatureFlagsRequestSchema.infer

export const CapabilitiesV1GetFeatureFlagsResponseSchema = type({
  'featureFlags?': type(CapabilitiesV1FeatureFlagSchema)
    .array()
    .describe('Map containing all features, also disable features are returned'),
  '+': 'reject',
})

export type CapabilitiesV1GetFeatureFlagsResponse =
  typeof CapabilitiesV1GetFeatureFlagsResponseSchema.infer

export const ConnectProtocolVersionSchema = type('1').describe(
  'Define the version of the Connect protocol',
)

export type ConnectProtocolVersion = typeof ConnectProtocolVersionSchema.infer

export const ConnectTimeoutHeaderSchema = type('number').describe('Define the timeout, in ms')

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
}).describe(
  'Contains an arbitrary serialized message along with a @type that describes the type of the serialized message, with an additional debug field for ConnectRPC error details.',
)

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
}).describe(
  'Error type returned by Connect: https://connectrpc.com/docs/go/errors/#http-representation',
)

export type ConnectError = typeof ConnectErrorSchema.infer

export const postCapabilitiesV1FeatureFlagsServiceGetFeatureFlagsHandler = defineHandler({
  header: {
    '~standard': type({
      'connect-protocol-version': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('1')
        .describe('Define the version of the Connect protocol'),
      'connect-timeout-ms?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .describe('Define the timeout, in ms'),
    })['~standard'],
  },
  json: { '~standard': CapabilitiesV1GetFeatureFlagsRequestSchema['~standard'] },
  response: { '~standard': CapabilitiesV1GetFeatureFlagsResponseSchema['~standard'] },
})
