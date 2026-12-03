import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const AdhocprofilesV1AdHocProfilesDiffRequestSchema = type({
  'leftId?': 'string',
  'rightId?': 'string',
  'profileType?': 'string | null',
  'maxNodes?': type(
    type(
      type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    ).or('string'),
  ).or('null'),
  '+': 'reject',
})

export type AdhocprofilesV1AdHocProfilesDiffRequest =
  typeof AdhocprofilesV1AdHocProfilesDiffRequestSchema.infer

export const AdhocprofilesV1AdHocProfilesDiffResponseSchema = type({
  'profileTypes?': 'string[]',
  'flamebearerProfile?': 'string',
  '+': 'reject',
})

export type AdhocprofilesV1AdHocProfilesDiffResponse =
  typeof AdhocprofilesV1AdHocProfilesDiffResponseSchema.infer

export const AdhocprofilesV1AdHocProfilesGetRequestSchema = type({
  'id?': type('string').describe('The unique identifier of the profile.'),
  'profileType?': type('string | null').describe(
    'The desired profile type (e.g., cpu, samples) for the returned flame graph. If omitted the first profile is returned.',
  ),
  'maxNodes?': type(
    type(
      type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    ).or('string'),
  )
    .or('null')
    .describe('Max nodes can be used to truncate the response.'),
  '+': 'reject',
})

export type AdhocprofilesV1AdHocProfilesGetRequest =
  typeof AdhocprofilesV1AdHocProfilesGetRequestSchema.infer

export const AdhocprofilesV1AdHocProfilesGetResponseSchema = type({
  'id?': 'string',
  'name?': 'string',
  'uploadedAt?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('string')
    .describe('timestamp in milliseconds'),
  'profileType?': 'string',
  'profileTypes?': type('string[]').describe(
    'Some profiles formats (like pprof) can contain multiple profile (sample) types inside. One of these can be passed\n in the Get request using the profile_type field.',
  ),
  'flamebearerProfile?': 'string',
  '+': 'reject',
})

export type AdhocprofilesV1AdHocProfilesGetResponse =
  typeof AdhocprofilesV1AdHocProfilesGetResponseSchema.infer

export const AdhocprofilesV1AdHocProfilesListRequestSchema = type({ '+': 'reject' })

export type AdhocprofilesV1AdHocProfilesListRequest =
  typeof AdhocprofilesV1AdHocProfilesListRequestSchema.infer

export const AdhocprofilesV1AdHocProfilesProfileMetadataSchema = type({
  'id?': 'string',
  'name?': 'string',
  'uploadedAt?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('string')
    .describe('timestamp in milliseconds'),
  '+': 'reject',
})

export type AdhocprofilesV1AdHocProfilesProfileMetadata =
  typeof AdhocprofilesV1AdHocProfilesProfileMetadataSchema.infer

export const AdhocprofilesV1AdHocProfilesListResponseSchema = type({
  'profiles?': type(AdhocprofilesV1AdHocProfilesProfileMetadataSchema).array(),
  '+': 'reject',
})

export type AdhocprofilesV1AdHocProfilesListResponse =
  typeof AdhocprofilesV1AdHocProfilesListResponseSchema.infer

export const AdhocprofilesV1AdHocProfilesUploadRequestSchema = type({
  'name?': type('string').describe(
    'This is typically the file name and it serves as a human readable name for the profile.',
  ),
  'profile?': type('string').describe(
    'This is the profile encoded in base64. The supported formats are pprof, json, collapsed and perf-script.',
  ),
  'maxNodes?': type(
    type(
      type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    ).or('string'),
  )
    .or('null')
    .describe('Max nodes can be used to truncate the response.'),
  '+': 'reject',
})

export type AdhocprofilesV1AdHocProfilesUploadRequest =
  typeof AdhocprofilesV1AdHocProfilesUploadRequestSchema.infer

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

export const postAdhocprofilesV1AdHocProfileServiceDiffHandler = defineHandler({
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
  json: { '~standard': AdhocprofilesV1AdHocProfilesDiffRequestSchema['~standard'] },
  response: { '~standard': AdhocprofilesV1AdHocProfilesDiffResponseSchema['~standard'] },
})

export const postAdhocprofilesV1AdHocProfileServiceGetHandler = defineHandler({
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
  json: { '~standard': AdhocprofilesV1AdHocProfilesGetRequestSchema['~standard'] },
  response: { '~standard': AdhocprofilesV1AdHocProfilesGetResponseSchema['~standard'] },
})

export const postAdhocprofilesV1AdHocProfileServiceListHandler = defineHandler({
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
  json: { '~standard': AdhocprofilesV1AdHocProfilesListRequestSchema['~standard'] },
  response: { '~standard': AdhocprofilesV1AdHocProfilesListResponseSchema['~standard'] },
})

export const postAdhocprofilesV1AdHocProfileServiceUploadHandler = defineHandler({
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
  json: { '~standard': AdhocprofilesV1AdHocProfilesUploadRequestSchema['~standard'] },
  response: { '~standard': AdhocprofilesV1AdHocProfilesGetResponseSchema['~standard'] },
})
