import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const CapabilitiesV1FeatureFlagSchema = z
  .strictObject({
    name: z
      .string()
      .meta({ description: 'Name of the feature, please use lower camel case.' })
      .exactOptional(),
    enabled: z
      .boolean()
      .meta({ description: 'Wether the feature flag is enabled or disabled.' })
      .exactOptional(),
    description: z
      .string()
      .nullable()
      .meta({ description: 'Optional description of the feature flag.' })
      .exactOptional(),
    documentationUrl: z
      .string()
      .nullable()
      .meta({ description: 'Optional URL to the documentation page of the feature flag.' })
      .exactOptional(),
  })
  .meta({ description: 'FeatureParameters contains the per feature flag parameters.' })

export type CapabilitiesV1FeatureFlag = z.infer<typeof CapabilitiesV1FeatureFlagSchema>

export const CapabilitiesV1GetFeatureFlagsRequestSchema = z.strictObject({})

export type CapabilitiesV1GetFeatureFlagsRequest = z.infer<
  typeof CapabilitiesV1GetFeatureFlagsRequestSchema
>

export const CapabilitiesV1GetFeatureFlagsResponseSchema = z.strictObject({
  featureFlags: z
    .array(CapabilitiesV1FeatureFlagSchema)
    .meta({ description: 'Map containing all features, also disable features are returned' })
    .exactOptional(),
})

export type CapabilitiesV1GetFeatureFlagsResponse = z.infer<
  typeof CapabilitiesV1GetFeatureFlagsResponseSchema
>

export const ConnectProtocolVersionSchema = z
  .literal(1)
  .meta({ description: 'Define the version of the Connect protocol' })

export type ConnectProtocolVersion = z.infer<typeof ConnectProtocolVersionSchema>

export const ConnectTimeoutHeaderSchema = z
  .number()
  .meta({ description: 'Define the timeout, in ms' })

export type ConnectTimeoutHeader = z.infer<typeof ConnectTimeoutHeaderSchema>

export const ConnectErrorDetailsAnySchema = z
  .looseObject({
    type: z
      .string()
      .meta({
        description:
          'A URL that acts as a globally unique identifier for the type of the serialized message. For example: `type.googleapis.com/google.rpc.ErrorInfo`. This is used to determine the schema of the data in the `value` field and is the discriminator for the `debug` field.',
      })
      .exactOptional(),
    value: z
      .file()
      .meta({
        description:
          'The Protobuf message, serialized as bytes and base64-encoded. The specific message type is identified by the `type` field.',
      })
      .exactOptional(),
    debug: z
      .discriminatedUnion('type', [z.any().meta({ description: 'Detailed error information.' })])
      .meta({
        description:
          "Deserialized error detail payload. The 'type' field indicates the schema. This field is for easier debugging and should not be relied upon for application logic.",
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Contains an arbitrary serialized message along with a @type that describes the type of the serialized message, with an additional debug field for ConnectRPC error details.',
  })

export type ConnectErrorDetailsAny = z.infer<typeof ConnectErrorDetailsAnySchema>

export const ConnectErrorSchema = z
  .looseObject({
    code: z
      .enum([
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
      ])
      .meta({
        description:
          'The status code, which should be an enum value of [google.rpc.Code][google.rpc.Code].',
        examples: ['not_found'],
      })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description:
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the [google.rpc.Status.details][google.rpc.Status.details] field, or localized by the client.',
      })
      .exactOptional(),
    details: z
      .array(ConnectErrorDetailsAnySchema)
      .meta({
        description:
          'A list of messages that carry the error details. There is no limit on the number of messages.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Error type returned by Connect: https://connectrpc.com/docs/go/errors/#http-representation',
  })

export type ConnectError = z.infer<typeof ConnectErrorSchema>

export const postCapabilitiesV1FeatureFlagsServiceGetFeatureFlagsHandler = defineHandler({
  header: z.object({
    'connect-protocol-version': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.literal(1),
      )
      .meta({ description: 'Define the version of the Connect protocol' }),
    'connect-timeout-ms': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ description: 'Define the timeout, in ms' })
      .exactOptional(),
  }),
  json: CapabilitiesV1GetFeatureFlagsRequestSchema,
  response: CapabilitiesV1GetFeatureFlagsResponseSchema,
})
