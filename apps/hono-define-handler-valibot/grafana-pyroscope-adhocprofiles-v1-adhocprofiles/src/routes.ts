import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AdhocprofilesV1AdHocProfilesDiffRequestSchema = v.partial(
  v.strictObject({
    leftId: v.string(),
    rightId: v.string(),
    profileType: v.nullable(v.string()),
    maxNodes: v.nullable(
      v.union([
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
    ),
  }),
)

export type AdhocprofilesV1AdHocProfilesDiffRequest = v.InferOutput<
  typeof AdhocprofilesV1AdHocProfilesDiffRequestSchema
>

export const AdhocprofilesV1AdHocProfilesDiffResponseSchema = v.partial(
  v.strictObject({ profileTypes: v.array(v.string()), flamebearerProfile: v.string() }),
)

export type AdhocprofilesV1AdHocProfilesDiffResponse = v.InferOutput<
  typeof AdhocprofilesV1AdHocProfilesDiffResponseSchema
>

export const AdhocprofilesV1AdHocProfilesGetRequestSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.string(), v.description('The unique identifier of the profile.')),
    profileType: v.pipe(
      v.nullable(v.string()),
      v.description(
        'The desired profile type (e.g., cpu, samples) for the returned flame graph. If omitted the first profile is returned.',
      ),
    ),
    maxNodes: v.pipe(
      v.nullable(
        v.union([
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
      ),
      v.description('Max nodes can be used to truncate the response.'),
    ),
  }),
)

export type AdhocprofilesV1AdHocProfilesGetRequest = v.InferOutput<
  typeof AdhocprofilesV1AdHocProfilesGetRequestSchema
>

export const AdhocprofilesV1AdHocProfilesGetResponseSchema = v.partial(
  v.strictObject({
    id: v.string(),
    name: v.string(),
    uploadedAt: v.pipe(
      v.union([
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
      v.description('timestamp in milliseconds'),
    ),
    profileType: v.string(),
    profileTypes: v.pipe(
      v.array(v.string()),
      v.description(
        'Some profiles formats (like pprof) can contain multiple profile (sample) types inside. One of these can be passed\n in the Get request using the profile_type field.',
      ),
    ),
    flamebearerProfile: v.string(),
  }),
)

export type AdhocprofilesV1AdHocProfilesGetResponse = v.InferOutput<
  typeof AdhocprofilesV1AdHocProfilesGetResponseSchema
>

export const AdhocprofilesV1AdHocProfilesListRequestSchema = v.partial(v.strictObject({}))

export type AdhocprofilesV1AdHocProfilesListRequest = v.InferOutput<
  typeof AdhocprofilesV1AdHocProfilesListRequestSchema
>

export const AdhocprofilesV1AdHocProfilesProfileMetadataSchema = v.partial(
  v.strictObject({
    id: v.string(),
    name: v.string(),
    uploadedAt: v.pipe(
      v.union([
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
      v.description('timestamp in milliseconds'),
    ),
  }),
)

export type AdhocprofilesV1AdHocProfilesProfileMetadata = v.InferOutput<
  typeof AdhocprofilesV1AdHocProfilesProfileMetadataSchema
>

export const AdhocprofilesV1AdHocProfilesListResponseSchema = v.partial(
  v.strictObject({ profiles: v.array(AdhocprofilesV1AdHocProfilesProfileMetadataSchema) }),
)

export type AdhocprofilesV1AdHocProfilesListResponse = v.InferOutput<
  typeof AdhocprofilesV1AdHocProfilesListResponseSchema
>

export const AdhocprofilesV1AdHocProfilesUploadRequestSchema = v.partial(
  v.strictObject({
    name: v.pipe(
      v.string(),
      v.description(
        'This is typically the file name and it serves as a human readable name for the profile.',
      ),
    ),
    profile: v.pipe(
      v.string(),
      v.description(
        'This is the profile encoded in base64. The supported formats are pprof, json, collapsed and perf-script.',
      ),
    ),
    maxNodes: v.pipe(
      v.nullable(
        v.union([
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
      ),
      v.description('Max nodes can be used to truncate the response.'),
    ),
  }),
)

export type AdhocprofilesV1AdHocProfilesUploadRequest = v.InferOutput<
  typeof AdhocprofilesV1AdHocProfilesUploadRequestSchema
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

export const postAdhocprofilesV1AdHocProfileServiceDiffHandler = defineHandler({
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
  json: AdhocprofilesV1AdHocProfilesDiffRequestSchema,
  response: AdhocprofilesV1AdHocProfilesDiffResponseSchema,
})

export const postAdhocprofilesV1AdHocProfileServiceGetHandler = defineHandler({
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
  json: AdhocprofilesV1AdHocProfilesGetRequestSchema,
  response: AdhocprofilesV1AdHocProfilesGetResponseSchema,
})

export const postAdhocprofilesV1AdHocProfileServiceListHandler = defineHandler({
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
  json: AdhocprofilesV1AdHocProfilesListRequestSchema,
  response: AdhocprofilesV1AdHocProfilesListResponseSchema,
})

export const postAdhocprofilesV1AdHocProfileServiceUploadHandler = defineHandler({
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
  json: AdhocprofilesV1AdHocProfilesUploadRequestSchema,
  response: AdhocprofilesV1AdHocProfilesGetResponseSchema,
})
