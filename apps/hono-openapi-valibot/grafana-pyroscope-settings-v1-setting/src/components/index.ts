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

export const SettingsV1DeleteSettingsRequestSchema = v.pipe(
  v.partial(v.strictObject({ name: v.string() })),
  v.metadata({ ref: 'settings.v1.DeleteSettingsRequest' }),
)

export type SettingsV1DeleteSettingsRequest = v.InferOutput<
  typeof SettingsV1DeleteSettingsRequestSchema
>

export const SettingsV1DeleteSettingsResponseSchema = v.pipe(
  v.partial(v.strictObject({})),
  v.metadata({ ref: 'settings.v1.DeleteSettingsResponse' }),
)

export type SettingsV1DeleteSettingsResponse = v.InferOutput<
  typeof SettingsV1DeleteSettingsResponseSchema
>

export const SettingsV1GetSettingsRequestSchema = v.pipe(
  v.partial(v.strictObject({})),
  v.metadata({ ref: 'settings.v1.GetSettingsRequest' }),
)

export type SettingsV1GetSettingsRequest = v.InferOutput<typeof SettingsV1GetSettingsRequestSchema>

export const SettingsV1SettingSchema = v.pipe(
  v.partial(
    v.strictObject({
      name: v.string(),
      value: v.string(),
      modifiedAt: v.union([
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
    }),
  ),
  v.metadata({ ref: 'settings.v1.Setting' }),
)

export type SettingsV1Setting = v.InferOutput<typeof SettingsV1SettingSchema>

export const SettingsV1GetSettingsResponseSchema = v.pipe(
  v.partial(v.strictObject({ settings: v.array(SettingsV1SettingSchema) })),
  v.metadata({ ref: 'settings.v1.GetSettingsResponse' }),
)

export type SettingsV1GetSettingsResponse = v.InferOutput<
  typeof SettingsV1GetSettingsResponseSchema
>

export const SettingsV1SetSettingsRequestSchema = v.pipe(
  v.partial(v.strictObject({ setting: SettingsV1SettingSchema })),
  v.metadata({ ref: 'settings.v1.SetSettingsRequest' }),
)

export type SettingsV1SetSettingsRequest = v.InferOutput<typeof SettingsV1SetSettingsRequestSchema>

export const SettingsV1SetSettingsResponseSchema = v.pipe(
  v.partial(v.strictObject({ setting: SettingsV1SettingSchema })),
  v.metadata({ ref: 'settings.v1.SetSettingsResponse' }),
)

export type SettingsV1SetSettingsResponse = v.InferOutput<
  typeof SettingsV1SetSettingsResponseSchema
>
