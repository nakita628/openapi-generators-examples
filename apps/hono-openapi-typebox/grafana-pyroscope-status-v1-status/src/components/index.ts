import { Type, type Static } from 'typebox'

export const GoogleProtobufAnySchema = Type.Object(
  { type: Type.Optional(Type.String()), value: Type.Optional(Type.String()) },
  {
    ref: 'google.protobuf.Any',
    description:
      'Contains an arbitrary serialized message along with a @type that describes the type of the serialized message.',
  },
)

export type GoogleProtobufAny = Static<typeof GoogleProtobufAnySchema>

export const GoogleApiHttpBodySchema = Type.Object(
  {
    contentType: Type.Optional(
      Type.String({
        description: 'The HTTP Content-Type header value specifying the content type of the body.',
      }),
    ),
    data: Type.Optional(
      Type.String({ description: 'The HTTP request/response body as raw binary.' }),
    ),
    extensions: Type.Optional(
      Type.Array(GoogleProtobufAnySchema, {
        description:
          'Application specific response metadata. Must be set in the first response\n for streaming APIs.',
      }),
    ),
  },
  {
    ref: 'google.api.HttpBody',
    additionalProperties: false,
    description:
      "Message that represents an arbitrary HTTP body. It should only be used for\n payload formats that can't be represented as JSON, such as raw binary or\n an HTML page.\n\n\n This message can be used both in streaming and non-streaming API methods in\n the request as well as the response.\n\n It can be used as a top-level request field, which is convenient if one\n wants to extract parameters from either the URL or HTTP template into the\n request fields and also want access to the raw HTTP body.\n\n Example:\n\n     message GetResourceRequest {\n       // A unique request id.\n       string request_id = 1;\n\n       // The raw HTTP body is bound to this field.\n       google.api.HttpBody http_body = 2;\n\n     }\n\n     service ResourceService {\n       rpc GetResource(GetResourceRequest)\n         returns (google.api.HttpBody);\n       rpc UpdateResource(google.api.HttpBody)\n         returns (google.protobuf.Empty);\n\n     }\n\n Example with streaming methods:\n\n     service CaldavService {\n       rpc GetCalendar(stream google.api.HttpBody)\n         returns (stream google.api.HttpBody);\n       rpc UpdateCalendar(stream google.api.HttpBody)\n         returns (stream google.api.HttpBody);\n\n     }\n\n Use of this type only changes how the request and response bodies are\n handled, all other features will continue to work unchanged.",
  },
)

export type GoogleApiHttpBody = Static<typeof GoogleApiHttpBodySchema>

export const StatusV1GetBuildInfoDataSchema = Type.Object(
  {
    version: Type.Optional(Type.String()),
    revision: Type.Optional(Type.String()),
    branch: Type.Optional(Type.String()),
    buildUser: Type.Optional(Type.String()),
    buildDate: Type.Optional(Type.String()),
    goVersion: Type.Optional(Type.String()),
  },
  { ref: 'status.v1.GetBuildInfoData', additionalProperties: false },
)

export type StatusV1GetBuildInfoData = Static<typeof StatusV1GetBuildInfoDataSchema>

export const StatusV1GetBuildInfoRequestSchema = Type.Object(
  {},
  { ref: 'status.v1.GetBuildInfoRequest', additionalProperties: false },
)

export type StatusV1GetBuildInfoRequest = Static<typeof StatusV1GetBuildInfoRequestSchema>

export const StatusV1GetBuildInfoResponseSchema = Type.Object(
  { status: Type.Optional(Type.String()), data: Type.Optional(StatusV1GetBuildInfoDataSchema) },
  { ref: 'status.v1.GetBuildInfoResponse', additionalProperties: false },
)

export type StatusV1GetBuildInfoResponse = Static<typeof StatusV1GetBuildInfoResponseSchema>

export const StatusV1GetConfigRequestSchema = Type.Object(
  {},
  { ref: 'status.v1.GetConfigRequest', additionalProperties: false },
)

export type StatusV1GetConfigRequest = Static<typeof StatusV1GetConfigRequestSchema>
