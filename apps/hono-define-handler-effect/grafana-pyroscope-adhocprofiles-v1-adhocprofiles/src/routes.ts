import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const AdhocprofilesV1AdHocProfilesDiffRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    leftId: Schema.optionalKey(Schema.String),
    rightId: Schema.optionalKey(Schema.String),
    profileType: Schema.optionalKey(Schema.NullOr(Schema.String)),
    maxNodes: Schema.optionalKey(
      Schema.NullOr(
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
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['leftId', 'rightId', 'profileType', 'maxNodes'].includes(key),
    ),
  ),
)

export type AdhocprofilesV1AdHocProfilesDiffRequest = Schema.Schema.Type<
  typeof AdhocprofilesV1AdHocProfilesDiffRequestSchema
>

export const AdhocprofilesV1AdHocProfilesDiffResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    profileTypes: Schema.optionalKey(Schema.Array(Schema.String)),
    flamebearerProfile: Schema.optionalKey(Schema.String),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['profileTypes', 'flamebearerProfile'].includes(key)),
  ),
)

export type AdhocprofilesV1AdHocProfilesDiffResponse = Schema.Schema.Type<
  typeof AdhocprofilesV1AdHocProfilesDiffResponseSchema
>

export const AdhocprofilesV1AdHocProfilesGetRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(
      Schema.String.annotate({ description: 'The unique identifier of the profile.' }),
    ),
    profileType: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'The desired profile type (e.g., cpu, samples) for the returned flame graph. If omitted the first profile is returned.',
      }),
    ),
    maxNodes: Schema.optionalKey(
      Schema.NullOr(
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
      ).annotate({ description: 'Max nodes can be used to truncate the response.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['id', 'profileType', 'maxNodes'].includes(key)),
  ),
)

export type AdhocprofilesV1AdHocProfilesGetRequest = Schema.Schema.Type<
  typeof AdhocprofilesV1AdHocProfilesGetRequestSchema
>

export const AdhocprofilesV1AdHocProfilesGetResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.String),
    name: Schema.optionalKey(Schema.String),
    uploadedAt: Schema.optionalKey(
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
      ]).annotate({ description: 'timestamp in milliseconds' }),
    ),
    profileType: Schema.optionalKey(Schema.String),
    profileTypes: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'Some profiles formats (like pprof) can contain multiple profile (sample) types inside. One of these can be passed\n in the Get request using the profile_type field.',
      }),
    ),
    flamebearerProfile: Schema.optionalKey(Schema.String),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['id', 'name', 'uploadedAt', 'profileType', 'profileTypes', 'flamebearerProfile'].includes(
        key,
      ),
    ),
  ),
)

export type AdhocprofilesV1AdHocProfilesGetResponse = Schema.Schema.Type<
  typeof AdhocprofilesV1AdHocProfilesGetResponseSchema
>

export const AdhocprofilesV1AdHocProfilesListRequestSchema = Schema.StructWithRest(
  Schema.Struct({}),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).length === 0))

export type AdhocprofilesV1AdHocProfilesListRequest = Schema.Schema.Type<
  typeof AdhocprofilesV1AdHocProfilesListRequestSchema
>

export const AdhocprofilesV1AdHocProfilesProfileMetadataSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.String),
    name: Schema.optionalKey(Schema.String),
    uploadedAt: Schema.optionalKey(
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
      ]).annotate({ description: 'timestamp in milliseconds' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['id', 'name', 'uploadedAt'].includes(key)),
  ),
)

export type AdhocprofilesV1AdHocProfilesProfileMetadata = Schema.Schema.Type<
  typeof AdhocprofilesV1AdHocProfilesProfileMetadataSchema
>

export const AdhocprofilesV1AdHocProfilesListResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    profiles: Schema.optionalKey(Schema.Array(AdhocprofilesV1AdHocProfilesProfileMetadataSchema)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['profiles'].includes(key))))

export type AdhocprofilesV1AdHocProfilesListResponse = Schema.Schema.Type<
  typeof AdhocprofilesV1AdHocProfilesListResponseSchema
>

export const AdhocprofilesV1AdHocProfilesUploadRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    name: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'This is typically the file name and it serves as a human readable name for the profile.',
      }),
    ),
    profile: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'This is the profile encoded in base64. The supported formats are pprof, json, collapsed and perf-script.',
      }),
    ),
    maxNodes: Schema.optionalKey(
      Schema.NullOr(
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
      ).annotate({ description: 'Max nodes can be used to truncate the response.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['name', 'profile', 'maxNodes'].includes(key)),
  ),
)

export type AdhocprofilesV1AdHocProfilesUploadRequest = Schema.Schema.Type<
  typeof AdhocprofilesV1AdHocProfilesUploadRequestSchema
>

export const ConnectProtocolVersionSchema = Schema.Literal(1).annotate({
  description: 'Define the version of the Connect protocol',
})

export type ConnectProtocolVersion = Schema.Schema.Type<typeof ConnectProtocolVersionSchema>

export const ConnectTimeoutHeaderSchema = Schema.Number.annotate({
  description: 'Define the timeout, in ms',
})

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
}).annotate({
  description:
    'Contains an arbitrary serialized message along with a @type that describes the type of the serialized message, with an additional debug field for ConnectRPC error details.',
})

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
}).annotate({
  description:
    'Error type returned by Connect: https://connectrpc.com/docs/go/errors/#http-representation',
})

export type ConnectError = Schema.Schema.Type<typeof ConnectErrorSchema>

export const postAdhocprofilesV1AdHocProfileServiceDiffHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'connect-protocol-version': Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.decodeTo(Schema.Literal(1)))
        .annotate({ description: 'Define the version of the Connect protocol' }),
      'connect-timeout-ms': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ description: 'Define the timeout, in ms' }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(AdhocprofilesV1AdHocProfilesDiffRequestSchema),
  response: Schema.toStandardSchemaV1(AdhocprofilesV1AdHocProfilesDiffResponseSchema),
})

export const postAdhocprofilesV1AdHocProfileServiceGetHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'connect-protocol-version': Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.decodeTo(Schema.Literal(1)))
        .annotate({ description: 'Define the version of the Connect protocol' }),
      'connect-timeout-ms': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ description: 'Define the timeout, in ms' }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(AdhocprofilesV1AdHocProfilesGetRequestSchema),
  response: Schema.toStandardSchemaV1(AdhocprofilesV1AdHocProfilesGetResponseSchema),
})

export const postAdhocprofilesV1AdHocProfileServiceListHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'connect-protocol-version': Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.decodeTo(Schema.Literal(1)))
        .annotate({ description: 'Define the version of the Connect protocol' }),
      'connect-timeout-ms': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ description: 'Define the timeout, in ms' }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(AdhocprofilesV1AdHocProfilesListRequestSchema),
  response: Schema.toStandardSchemaV1(AdhocprofilesV1AdHocProfilesListResponseSchema),
})

export const postAdhocprofilesV1AdHocProfileServiceUploadHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'connect-protocol-version': Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.decodeTo(Schema.Literal(1)))
        .annotate({ description: 'Define the version of the Connect protocol' }),
      'connect-timeout-ms': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ description: 'Define the timeout, in ms' }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(AdhocprofilesV1AdHocProfilesUploadRequestSchema),
  response: Schema.toStandardSchemaV1(AdhocprofilesV1AdHocProfilesGetResponseSchema),
})
