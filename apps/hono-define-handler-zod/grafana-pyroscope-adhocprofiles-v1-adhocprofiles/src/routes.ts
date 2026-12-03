import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AdhocprofilesV1AdHocProfilesDiffRequestSchema = z.strictObject({
  leftId: z.string().exactOptional(),
  rightId: z.string().exactOptional(),
  profileType: z.string().nullable().exactOptional(),
  maxNodes: z
    .union([
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
      z.string(),
    ])
    .nullable()
    .exactOptional(),
})

export type AdhocprofilesV1AdHocProfilesDiffRequest = z.infer<
  typeof AdhocprofilesV1AdHocProfilesDiffRequestSchema
>

export const AdhocprofilesV1AdHocProfilesDiffResponseSchema = z.strictObject({
  profileTypes: z.array(z.string()).exactOptional(),
  flamebearerProfile: z.string().exactOptional(),
})

export type AdhocprofilesV1AdHocProfilesDiffResponse = z.infer<
  typeof AdhocprofilesV1AdHocProfilesDiffResponseSchema
>

export const AdhocprofilesV1AdHocProfilesGetRequestSchema = z.strictObject({
  id: z.string().meta({ description: 'The unique identifier of the profile.' }).exactOptional(),
  profileType: z
    .string()
    .nullable()
    .meta({
      description:
        'The desired profile type (e.g., cpu, samples) for the returned flame graph. If omitted the first profile is returned.',
    })
    .exactOptional(),
  maxNodes: z
    .union([
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
      z.string(),
    ])
    .nullable()
    .meta({ description: 'Max nodes can be used to truncate the response.' })
    .exactOptional(),
})

export type AdhocprofilesV1AdHocProfilesGetRequest = z.infer<
  typeof AdhocprofilesV1AdHocProfilesGetRequestSchema
>

export const AdhocprofilesV1AdHocProfilesGetResponseSchema = z.strictObject({
  id: z.string().exactOptional(),
  name: z.string().exactOptional(),
  uploadedAt: z
    .union([
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
      z.string(),
    ])
    .meta({ description: 'timestamp in milliseconds' })
    .exactOptional(),
  profileType: z.string().exactOptional(),
  profileTypes: z
    .array(z.string())
    .meta({
      description:
        'Some profiles formats (like pprof) can contain multiple profile (sample) types inside. One of these can be passed\n in the Get request using the profile_type field.',
    })
    .exactOptional(),
  flamebearerProfile: z.string().exactOptional(),
})

export type AdhocprofilesV1AdHocProfilesGetResponse = z.infer<
  typeof AdhocprofilesV1AdHocProfilesGetResponseSchema
>

export const AdhocprofilesV1AdHocProfilesListRequestSchema = z.strictObject({})

export type AdhocprofilesV1AdHocProfilesListRequest = z.infer<
  typeof AdhocprofilesV1AdHocProfilesListRequestSchema
>

export const AdhocprofilesV1AdHocProfilesProfileMetadataSchema = z.strictObject({
  id: z.string().exactOptional(),
  name: z.string().exactOptional(),
  uploadedAt: z
    .union([
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
      z.string(),
    ])
    .meta({ description: 'timestamp in milliseconds' })
    .exactOptional(),
})

export type AdhocprofilesV1AdHocProfilesProfileMetadata = z.infer<
  typeof AdhocprofilesV1AdHocProfilesProfileMetadataSchema
>

export const AdhocprofilesV1AdHocProfilesListResponseSchema = z.strictObject({
  profiles: z.array(AdhocprofilesV1AdHocProfilesProfileMetadataSchema).exactOptional(),
})

export type AdhocprofilesV1AdHocProfilesListResponse = z.infer<
  typeof AdhocprofilesV1AdHocProfilesListResponseSchema
>

export const AdhocprofilesV1AdHocProfilesUploadRequestSchema = z.strictObject({
  name: z
    .string()
    .meta({
      description:
        'This is typically the file name and it serves as a human readable name for the profile.',
    })
    .exactOptional(),
  profile: z
    .string()
    .meta({
      description:
        'This is the profile encoded in base64. The supported formats are pprof, json, collapsed and perf-script.',
    })
    .exactOptional(),
  maxNodes: z
    .union([
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
      z.string(),
    ])
    .nullable()
    .meta({ description: 'Max nodes can be used to truncate the response.' })
    .exactOptional(),
})

export type AdhocprofilesV1AdHocProfilesUploadRequest = z.infer<
  typeof AdhocprofilesV1AdHocProfilesUploadRequestSchema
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

export const postAdhocprofilesV1AdHocProfileServiceDiffHandler = defineHandler({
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
  json: AdhocprofilesV1AdHocProfilesDiffRequestSchema,
  response: AdhocprofilesV1AdHocProfilesDiffResponseSchema,
})

export const postAdhocprofilesV1AdHocProfileServiceGetHandler = defineHandler({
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
  json: AdhocprofilesV1AdHocProfilesGetRequestSchema,
  response: AdhocprofilesV1AdHocProfilesGetResponseSchema,
})

export const postAdhocprofilesV1AdHocProfileServiceListHandler = defineHandler({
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
  json: AdhocprofilesV1AdHocProfilesListRequestSchema,
  response: AdhocprofilesV1AdHocProfilesListResponseSchema,
})

export const postAdhocprofilesV1AdHocProfileServiceUploadHandler = defineHandler({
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
  json: AdhocprofilesV1AdHocProfilesUploadRequestSchema,
  response: AdhocprofilesV1AdHocProfilesGetResponseSchema,
})
