import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const GoogleProtobufAnySchema = v.pipe(
  v.partial(v.looseObject({ type: v.string(), value: v.file() })),
  v.description(
    'Contains an arbitrary serialized message along with a @type that describes the type of the serialized message.',
  ),
)

export type GoogleProtobufAny = v.InferOutput<typeof GoogleProtobufAnySchema>

export const GoogleApiHttpBodySchema = v.pipe(
  v.partial(
    v.strictObject({
      contentType: v.pipe(
        v.string(),
        v.description(
          'The HTTP Content-Type header value specifying the content type of the body.',
        ),
      ),
      data: v.pipe(v.string(), v.description('The HTTP request/response body as raw binary.')),
      extensions: v.pipe(
        v.array(GoogleProtobufAnySchema),
        v.description(
          'Application specific response metadata. Must be set in the first response\n for streaming APIs.',
        ),
      ),
    }),
  ),
  v.description(
    "Message that represents an arbitrary HTTP body. It should only be used for\n payload formats that can't be represented as JSON, such as raw binary or\n an HTML page.\n\n\n This message can be used both in streaming and non-streaming API methods in\n the request as well as the response.\n\n It can be used as a top-level request field, which is convenient if one\n wants to extract parameters from either the URL or HTTP template into the\n request fields and also want access to the raw HTTP body.\n\n Example:\n\n     message GetResourceRequest {\n       // A unique request id.\n       string request_id = 1;\n\n       // The raw HTTP body is bound to this field.\n       google.api.HttpBody http_body = 2;\n\n     }\n\n     service ResourceService {\n       rpc GetResource(GetResourceRequest)\n         returns (google.api.HttpBody);\n       rpc UpdateResource(google.api.HttpBody)\n         returns (google.protobuf.Empty);\n\n     }\n\n Example with streaming methods:\n\n     service CaldavService {\n       rpc GetCalendar(stream google.api.HttpBody)\n         returns (stream google.api.HttpBody);\n       rpc UpdateCalendar(stream google.api.HttpBody)\n         returns (stream google.api.HttpBody);\n\n     }\n\n Use of this type only changes how the request and response bodies are\n handled, all other features will continue to work unchanged.",
  ),
)

export type GoogleApiHttpBody = v.InferOutput<typeof GoogleApiHttpBodySchema>

export const StatusV1GetBuildInfoDataSchema = v.partial(
  v.strictObject({
    version: v.string(),
    revision: v.string(),
    branch: v.string(),
    buildUser: v.string(),
    buildDate: v.string(),
    goVersion: v.string(),
  }),
)

export type StatusV1GetBuildInfoData = v.InferOutput<typeof StatusV1GetBuildInfoDataSchema>

export const StatusV1GetBuildInfoRequestSchema = v.partial(v.strictObject({}))

export type StatusV1GetBuildInfoRequest = v.InferOutput<typeof StatusV1GetBuildInfoRequestSchema>

export const StatusV1GetBuildInfoResponseSchema = v.partial(
  v.strictObject({ status: v.string(), data: StatusV1GetBuildInfoDataSchema }),
)

export type StatusV1GetBuildInfoResponse = v.InferOutput<typeof StatusV1GetBuildInfoResponseSchema>

export const StatusV1GetConfigRequestSchema = v.partial(v.strictObject({}))

export type StatusV1GetConfigRequest = v.InferOutput<typeof StatusV1GetConfigRequestSchema>

export const getApiV1StatusBuildinfoHandler = defineHandler({
  response: StatusV1GetBuildInfoResponseSchema,
})

export const getApiV1StatusConfigHandler = defineHandler({ response: GoogleApiHttpBodySchema })

export const getApiV1StatusConfigDefaultHandler = defineHandler({
  response: GoogleApiHttpBodySchema,
})

export const getApiV1StatusConfigDiffHandler = defineHandler({ response: GoogleApiHttpBodySchema })
