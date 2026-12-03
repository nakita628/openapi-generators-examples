import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const GoogleProtobufAnySchema = type({
  'type?': 'string',
  'value?': 'File',
  '+': 'delete',
}).describe(
  'Contains an arbitrary serialized message along with a @type that describes the type of the serialized message.',
)

export type GoogleProtobufAny = typeof GoogleProtobufAnySchema.infer

export const GoogleApiHttpBodySchema = type({
  'contentType?': type('string').describe(
    'The HTTP Content-Type header value specifying the content type of the body.',
  ),
  'data?': type('string').describe('The HTTP request/response body as raw binary.'),
  'extensions?': type(GoogleProtobufAnySchema)
    .array()
    .describe(
      'Application specific response metadata. Must be set in the first response\n for streaming APIs.',
    ),
  '+': 'reject',
}).describe(
  "Message that represents an arbitrary HTTP body. It should only be used for\n payload formats that can't be represented as JSON, such as raw binary or\n an HTML page.\n\n\n This message can be used both in streaming and non-streaming API methods in\n the request as well as the response.\n\n It can be used as a top-level request field, which is convenient if one\n wants to extract parameters from either the URL or HTTP template into the\n request fields and also want access to the raw HTTP body.\n\n Example:\n\n     message GetResourceRequest {\n       // A unique request id.\n       string request_id = 1;\n\n       // The raw HTTP body is bound to this field.\n       google.api.HttpBody http_body = 2;\n\n     }\n\n     service ResourceService {\n       rpc GetResource(GetResourceRequest)\n         returns (google.api.HttpBody);\n       rpc UpdateResource(google.api.HttpBody)\n         returns (google.protobuf.Empty);\n\n     }\n\n Example with streaming methods:\n\n     service CaldavService {\n       rpc GetCalendar(stream google.api.HttpBody)\n         returns (stream google.api.HttpBody);\n       rpc UpdateCalendar(stream google.api.HttpBody)\n         returns (stream google.api.HttpBody);\n\n     }\n\n Use of this type only changes how the request and response bodies are\n handled, all other features will continue to work unchanged.",
)

export type GoogleApiHttpBody = typeof GoogleApiHttpBodySchema.infer

export const StatusV1GetBuildInfoDataSchema = type({
  'version?': 'string',
  'revision?': 'string',
  'branch?': 'string',
  'buildUser?': 'string',
  'buildDate?': 'string',
  'goVersion?': 'string',
  '+': 'reject',
})

export type StatusV1GetBuildInfoData = typeof StatusV1GetBuildInfoDataSchema.infer

export const StatusV1GetBuildInfoRequestSchema = type({ '+': 'reject' })

export type StatusV1GetBuildInfoRequest = typeof StatusV1GetBuildInfoRequestSchema.infer

export const StatusV1GetBuildInfoResponseSchema = type({
  'status?': 'string',
  'data?': StatusV1GetBuildInfoDataSchema,
  '+': 'reject',
})

export type StatusV1GetBuildInfoResponse = typeof StatusV1GetBuildInfoResponseSchema.infer

export const StatusV1GetConfigRequestSchema = type({ '+': 'reject' })

export type StatusV1GetConfigRequest = typeof StatusV1GetConfigRequestSchema.infer

export const getApiV1StatusBuildinfoHandler = defineHandler({
  response: { '~standard': StatusV1GetBuildInfoResponseSchema['~standard'] },
})

export const getApiV1StatusConfigHandler = defineHandler({
  response: { '~standard': GoogleApiHttpBodySchema['~standard'] },
})

export const getApiV1StatusConfigDefaultHandler = defineHandler({
  response: { '~standard': GoogleApiHttpBodySchema['~standard'] },
})

export const getApiV1StatusConfigDiffHandler = defineHandler({
  response: { '~standard': GoogleApiHttpBodySchema['~standard'] },
})
