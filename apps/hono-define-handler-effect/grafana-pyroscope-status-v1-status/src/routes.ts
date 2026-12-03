import { defineHandler } from 'hono/factory'
import { Schema } from 'effect'

export const GoogleProtobufAnySchema = Schema.Struct({
  type: Schema.optionalKey(Schema.String),
  value: Schema.optionalKey(Schema.instanceOf(File)),
}).annotate({
  description:
    'Contains an arbitrary serialized message along with a @type that describes the type of the serialized message.',
})

export type GoogleProtobufAny = Schema.Schema.Type<typeof GoogleProtobufAnySchema>

export const GoogleApiHttpBodySchema = Schema.StructWithRest(
  Schema.Struct({
    contentType: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The HTTP Content-Type header value specifying the content type of the body.',
      }),
    ),
    data: Schema.optionalKey(
      Schema.String.annotate({ description: 'The HTTP request/response body as raw binary.' }),
    ),
    extensions: Schema.optionalKey(
      Schema.Array(GoogleProtobufAnySchema).annotate({
        description:
          'Application specific response metadata. Must be set in the first response\n for streaming APIs.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['contentType', 'data', 'extensions'].includes(key)),
    ),
  )
  .annotate({
    description:
      "Message that represents an arbitrary HTTP body. It should only be used for\n payload formats that can't be represented as JSON, such as raw binary or\n an HTML page.\n\n\n This message can be used both in streaming and non-streaming API methods in\n the request as well as the response.\n\n It can be used as a top-level request field, which is convenient if one\n wants to extract parameters from either the URL or HTTP template into the\n request fields and also want access to the raw HTTP body.\n\n Example:\n\n     message GetResourceRequest {\n       // A unique request id.\n       string request_id = 1;\n\n       // The raw HTTP body is bound to this field.\n       google.api.HttpBody http_body = 2;\n\n     }\n\n     service ResourceService {\n       rpc GetResource(GetResourceRequest)\n         returns (google.api.HttpBody);\n       rpc UpdateResource(google.api.HttpBody)\n         returns (google.protobuf.Empty);\n\n     }\n\n Example with streaming methods:\n\n     service CaldavService {\n       rpc GetCalendar(stream google.api.HttpBody)\n         returns (stream google.api.HttpBody);\n       rpc UpdateCalendar(stream google.api.HttpBody)\n         returns (stream google.api.HttpBody);\n\n     }\n\n Use of this type only changes how the request and response bodies are\n handled, all other features will continue to work unchanged.",
  })

export type GoogleApiHttpBody = Schema.Schema.Type<typeof GoogleApiHttpBodySchema>

export const StatusV1GetBuildInfoDataSchema = Schema.StructWithRest(
  Schema.Struct({
    version: Schema.optionalKey(Schema.String),
    revision: Schema.optionalKey(Schema.String),
    branch: Schema.optionalKey(Schema.String),
    buildUser: Schema.optionalKey(Schema.String),
    buildDate: Schema.optionalKey(Schema.String),
    goVersion: Schema.optionalKey(Schema.String),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['version', 'revision', 'branch', 'buildUser', 'buildDate', 'goVersion'].includes(key),
    ),
  ),
)

export type StatusV1GetBuildInfoData = Schema.Schema.Type<typeof StatusV1GetBuildInfoDataSchema>

export const StatusV1GetBuildInfoRequestSchema = Schema.StructWithRest(Schema.Struct({}), [
  Schema.Record(Schema.String, Schema.Unknown),
]).check(Schema.makeFilter((input) => Object.keys(input).length === 0))

export type StatusV1GetBuildInfoRequest = Schema.Schema.Type<
  typeof StatusV1GetBuildInfoRequestSchema
>

export const StatusV1GetBuildInfoResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    status: Schema.optionalKey(Schema.String),
    data: Schema.optionalKey(StatusV1GetBuildInfoDataSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['status', 'data'].includes(key))),
)

export type StatusV1GetBuildInfoResponse = Schema.Schema.Type<
  typeof StatusV1GetBuildInfoResponseSchema
>

export const StatusV1GetConfigRequestSchema = Schema.StructWithRest(Schema.Struct({}), [
  Schema.Record(Schema.String, Schema.Unknown),
]).check(Schema.makeFilter((input) => Object.keys(input).length === 0))

export type StatusV1GetConfigRequest = Schema.Schema.Type<typeof StatusV1GetConfigRequestSchema>

export const getApiV1StatusBuildinfoHandler = defineHandler({
  response: Schema.toStandardSchemaV1(StatusV1GetBuildInfoResponseSchema),
})

export const getApiV1StatusConfigHandler = defineHandler({
  response: Schema.toStandardSchemaV1(GoogleApiHttpBodySchema),
})

export const getApiV1StatusConfigDefaultHandler = defineHandler({
  response: Schema.toStandardSchemaV1(GoogleApiHttpBodySchema),
})

export const getApiV1StatusConfigDiffHandler = defineHandler({
  response: Schema.toStandardSchemaV1(GoogleApiHttpBodySchema),
})
