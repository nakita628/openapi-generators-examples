import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const CapabilitiesV1FeatureFlagSchema = v.pipe(
  v.partial(
    v.strictObject({
      name: v.pipe(v.string(), v.description('Name of the feature, please use lower camel case.')),
      enabled: v.pipe(
        v.boolean(),
        v.description('Wether the feature flag is enabled or disabled.'),
      ),
      description: v.pipe(
        v.nullable(v.string()),
        v.description('Optional description of the feature flag.'),
      ),
      documentationUrl: v.pipe(
        v.nullable(v.string()),
        v.description('Optional URL to the documentation page of the feature flag.'),
      ),
    }),
  ),
  v.description('FeatureParameters contains the per feature flag parameters.'),
)

export type CapabilitiesV1FeatureFlag = v.InferOutput<typeof CapabilitiesV1FeatureFlagSchema>

export const CapabilitiesV1GetFeatureFlagsRequestSchema = v.partial(v.strictObject({}))

export type CapabilitiesV1GetFeatureFlagsRequest = v.InferOutput<
  typeof CapabilitiesV1GetFeatureFlagsRequestSchema
>

export const CapabilitiesV1GetFeatureFlagsResponseSchema = v.partial(
  v.strictObject({
    featureFlags: v.pipe(
      v.array(CapabilitiesV1FeatureFlagSchema),
      v.description('Map containing all features, also disable features are returned'),
    ),
  }),
)

export type CapabilitiesV1GetFeatureFlagsResponse = v.InferOutput<
  typeof CapabilitiesV1GetFeatureFlagsResponseSchema
>

export const ConnectProtocolVersionSchema = v.pipe(
  v.literal(1),
  v.description('Define the version of the Connect protocol'),
)

export type ConnectProtocolVersion = v.InferOutput<typeof ConnectProtocolVersionSchema>

export const ConnectTimeoutHeaderSchema = v.pipe(
  v.number(),
  v.description('Define the timeout, in ms'),
)

export type ConnectTimeoutHeader = v.InferOutput<typeof ConnectTimeoutHeaderSchema>

export const ConnectErrorDetailsAnySchema = v.pipe(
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
)

export type ConnectErrorDetailsAny = v.InferOutput<typeof ConnectErrorDetailsAnySchema>

export const ConnectErrorSchema = v.pipe(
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
)

export type ConnectError = v.InferOutput<typeof ConnectErrorSchema>

export const postCapabilitiesV1FeatureFlagsServiceGetFeatureFlagsHandler = defineHandler({
  header: v.object({
    'connect-protocol-version': v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number', enum: [1] }),
        v.transform((input) => Number(input)),
        v.literal(1),
      ),
      v.description('Define the version of the Connect protocol'),
    ),
    'connect-timeout-ms': v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.description('Define the timeout, in ms'),
      ),
    ),
  }),
  json: CapabilitiesV1GetFeatureFlagsRequestSchema,
  response: CapabilitiesV1GetFeatureFlagsResponseSchema,
})
