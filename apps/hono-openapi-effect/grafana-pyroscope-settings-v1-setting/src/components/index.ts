import { Schema, SchemaTransformation } from 'effect'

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

export const SettingsV1DeleteSettingsRequestSchema = Schema.StructWithRest(
  Schema.Struct({ name: Schema.optionalKey(Schema.String) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['name'].includes(key))))
  .annotate({ identifier: 'settings.v1.DeleteSettingsRequest' })

export type SettingsV1DeleteSettingsRequest = Schema.Schema.Type<
  typeof SettingsV1DeleteSettingsRequestSchema
>

export const SettingsV1DeleteSettingsResponseSchema = Schema.StructWithRest(Schema.Struct({}), [
  Schema.Record(Schema.String, Schema.Unknown),
])
  .check(Schema.makeFilter((input) => Object.keys(input).length === 0))
  .annotate({ identifier: 'settings.v1.DeleteSettingsResponse' })

export type SettingsV1DeleteSettingsResponse = Schema.Schema.Type<
  typeof SettingsV1DeleteSettingsResponseSchema
>

export const SettingsV1GetSettingsRequestSchema = Schema.StructWithRest(Schema.Struct({}), [
  Schema.Record(Schema.String, Schema.Unknown),
])
  .check(Schema.makeFilter((input) => Object.keys(input).length === 0))
  .annotate({ identifier: 'settings.v1.GetSettingsRequest' })

export type SettingsV1GetSettingsRequest = Schema.Schema.Type<
  typeof SettingsV1GetSettingsRequestSchema
>

export const SettingsV1SettingSchema = Schema.StructWithRest(
  Schema.Struct({
    name: Schema.optionalKey(Schema.String),
    value: Schema.optionalKey(Schema.String),
    modifiedAt: Schema.optionalKey(
      Schema.Union([
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        Schema.String,
      ]),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['name', 'value', 'modifiedAt'].includes(key)),
    ),
  )
  .annotate({ identifier: 'settings.v1.Setting' })

export type SettingsV1Setting = Schema.Schema.Type<typeof SettingsV1SettingSchema>

export const SettingsV1GetSettingsResponseSchema = Schema.StructWithRest(
  Schema.Struct({ settings: Schema.optionalKey(Schema.Array(SettingsV1SettingSchema)) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['settings'].includes(key))),
  )
  .annotate({ identifier: 'settings.v1.GetSettingsResponse' })

export type SettingsV1GetSettingsResponse = Schema.Schema.Type<
  typeof SettingsV1GetSettingsResponseSchema
>

export const SettingsV1SetSettingsRequestSchema = Schema.StructWithRest(
  Schema.Struct({ setting: Schema.optionalKey(SettingsV1SettingSchema) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['setting'].includes(key))))
  .annotate({ identifier: 'settings.v1.SetSettingsRequest' })

export type SettingsV1SetSettingsRequest = Schema.Schema.Type<
  typeof SettingsV1SetSettingsRequestSchema
>

export const SettingsV1SetSettingsResponseSchema = Schema.StructWithRest(
  Schema.Struct({ setting: Schema.optionalKey(SettingsV1SettingSchema) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['setting'].includes(key))))
  .annotate({ identifier: 'settings.v1.SetSettingsResponse' })

export type SettingsV1SetSettingsResponse = Schema.Schema.Type<
  typeof SettingsV1SetSettingsResponseSchema
>
