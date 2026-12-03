import { t } from 'elysia'

export const GoogleProtobufAnySchema = t.Object(
  { type: t.Optional(t.String()), value: t.Optional(t.File()) },
  {
    description:
      'Contains an arbitrary serialized message along with a @type that describes the type of the serialized message.',
  },
)

export const GoogleApiHttpBodySchema = t.Object(
  {
    contentType: t.Optional(
      t.String({
        title: 'content_type',
        description: 'The HTTP Content-Type header value specifying the content type of the body.',
      }),
    ),
    data: t.Optional(
      t.String({
        format: 'byte',
        title: 'data',
        description: 'The HTTP request/response body as raw binary.',
      }),
    ),
    extensions: t.Optional(
      t.Array(GoogleProtobufAnySchema, {
        title: 'extensions',
        description:
          'Application specific response metadata. Must be set in the first response\n for streaming APIs.',
      }),
    ),
  },
  {
    additionalProperties: false,
    title: 'HttpBody',
    description:
      "Message that represents an arbitrary HTTP body. It should only be used for\n payload formats that can't be represented as JSON, such as raw binary or\n an HTML page.\n\n\n This message can be used both in streaming and non-streaming API methods in\n the request as well as the response.\n\n It can be used as a top-level request field, which is convenient if one\n wants to extract parameters from either the URL or HTTP template into the\n request fields and also want access to the raw HTTP body.\n\n Example:\n\n     message GetResourceRequest {\n       // A unique request id.\n       string request_id = 1;\n\n       // The raw HTTP body is bound to this field.\n       google.api.HttpBody http_body = 2;\n\n     }\n\n     service ResourceService {\n       rpc GetResource(GetResourceRequest)\n         returns (google.api.HttpBody);\n       rpc UpdateResource(google.api.HttpBody)\n         returns (google.protobuf.Empty);\n\n     }\n\n Example with streaming methods:\n\n     service CaldavService {\n       rpc GetCalendar(stream google.api.HttpBody)\n         returns (stream google.api.HttpBody);\n       rpc UpdateCalendar(stream google.api.HttpBody)\n         returns (stream google.api.HttpBody);\n\n     }\n\n Use of this type only changes how the request and response bodies are\n handled, all other features will continue to work unchanged.",
  },
)

export const StatusV1GetBuildInfoDataSchema = t.Object(
  {
    version: t.Optional(t.String({ title: 'version' })),
    revision: t.Optional(t.String({ title: 'revision' })),
    branch: t.Optional(t.String({ title: 'branch' })),
    buildUser: t.Optional(t.String({ title: 'build_user' })),
    buildDate: t.Optional(t.String({ title: 'build_date' })),
    goVersion: t.Optional(t.String({ title: 'go_version' })),
  },
  { additionalProperties: false, title: 'GetBuildInfoData' },
)

export const StatusV1GetBuildInfoRequestSchema = t.Object(
  {},
  { additionalProperties: false, title: 'GetBuildInfoRequest' },
)

export const StatusV1GetBuildInfoResponseSchema = t.Object(
  {
    status: t.Optional(t.String({ title: 'status' })),
    data: t.Optional(StatusV1GetBuildInfoDataSchema),
  },
  { additionalProperties: false, title: 'GetBuildInfoResponse' },
)

export const StatusV1GetConfigRequestSchema = t.Object(
  {},
  { additionalProperties: false, title: 'GetConfigRequest' },
)
