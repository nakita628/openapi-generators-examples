import { resolver } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'

export const HttpBodySchema = Schema.Struct({
  contentType: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The HTTP Content-Type header value specifying the content type of the body.',
    }),
  ),
  data: Schema.optionalKey(
    Schema.String.annotate({ description: 'The HTTP request/response body as raw binary.' }),
  ),
  extensions: Schema.optionalKey(
    Schema.Array(
      Schema.Record(
        Schema.String,
        Schema.Unknown.annotate({
          description: 'Properties of the object. Contains field @type with type URL.',
        }),
      ),
    ).annotate({
      description:
        'Application specific response metadata. Must be set in the first response for streaming APIs.',
    }),
  ),
})
  .annotate({
    description:
      "Message that represents an arbitrary HTTP body. It should only be used for payload formats that can't be represented as JSON, such as raw binary or an HTML page. This message can be used both in streaming and non-streaming API methods in the request as well as the response. It can be used as a top-level request field, which is convenient if one wants to extract parameters from either the URL or HTTP template into the request fields and also want access to the raw HTTP body. Example: message GetResourceRequest { // A unique request id. string request_id = 1; // The raw HTTP body is bound to this field. google.api.HttpBody http_body = 2; } service ResourceService { rpc GetResource(GetResourceRequest) returns (google.api.HttpBody); rpc UpdateResource(google.api.HttpBody) returns (google.protobuf.Empty); } Example with streaming methods: service CaldavService { rpc GetCalendar(stream google.api.HttpBody) returns (stream google.api.HttpBody); rpc UpdateCalendar(stream google.api.HttpBody) returns (stream google.api.HttpBody); } Use of this type only changes how the request and response bodies are handled, all other features will continue to work unchanged.",
  })
  .annotate({ identifier: 'HttpBody' })

export type HttpBody = Schema.Schema.Type<typeof HttpBodySchema>

export const LinkSchema = Schema.Struct({
  href: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Target URL of a link. Example: "http://example.com/previous".',
    }),
  ),
  hreflang: Schema.optionalKey(
    Schema.String.annotate({ description: 'Language code of a link. Example: "en".' }),
  ),
  media: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Media type of the link destination. Example: "screen".',
    }),
  ),
  rel: Schema.optionalKey(
    Schema.String.annotate({ description: 'Relation type of a link. Example: "previous".' }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({ description: 'Title of this link. Example: "title".' }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Content type of the link. Example: "application/json".',
    }),
  ),
  value: Schema.optionalKey(
    Schema.String.annotate({
      description: 'URL giving context for the link. Example: "http://example.com/current".',
    }),
  ),
})
  .annotate({
    description:
      'Links object defined in [section 4.2 of RFC 7483](https://tools.ietf.org/html/rfc7483#section-4.2).',
  })
  .annotate({ identifier: 'Link' })

export type Link = Schema.Schema.Type<typeof LinkSchema>

export const NoticeSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'Description of the notice.' }),
  ),
  links: Schema.optionalKey(
    Schema.Array(LinkSchema).annotate({
      description: 'Link to a document containing more information.',
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({ description: 'Title of a notice. Example: "Terms of Service".' }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Type values defined in [section 10.2.1 of RFC 7483](https://tools.ietf.org/html/rfc7483#section-10.2.1) specific to a whole response: "result set truncated due to authorization", "result set truncated due to excessive load", "result set truncated due to unexplainable reasons".',
    }),
  ),
})
  .annotate({
    description:
      'Notices object defined in [section 4.3 of RFC 7483](https://tools.ietf.org/html/rfc7483#section-4.3).',
  })
  .annotate({ identifier: 'Notice' })

export type Notice = Schema.Schema.Type<typeof NoticeSchema>

export const RdapResponseSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'Error description.' }),
  ),
  errorCode: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Error HTTP code. Example: "501".',
    }),
  ),
  jsonResponse: Schema.optionalKey(
    HttpBodySchema.annotate({
      description: 'HTTP response with content type set to "application/json+rdap".',
    }),
  ),
  lang: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Error language code. Error response info fields are defined in [section 6 of RFC 7483](https://tools.ietf.org/html/rfc7483#section-6).',
    }),
  ),
  notices: Schema.optionalKey(
    Schema.Array(NoticeSchema).annotate({ description: 'Notices applying to this response.' }),
  ),
  rdapConformance: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'RDAP conformance level.' }),
  ),
  title: Schema.optionalKey(Schema.String.annotate({ description: 'Error title.' })),
})
  .annotate({ description: 'Response to a general RDAP query.' })
  .annotate({ identifier: 'RdapResponse' })

export type RdapResponse = Schema.Schema.Type<typeof RdapResponseSchema>

export const XgafvParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.Literals(['1', '2'])))
export const AccessTokenParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const AltParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.Literals(['json', 'media', 'proto'])),
)
export const CallbackParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const FieldsParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const KeyParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const OauthTokenParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const PrettyPrintParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(
      Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    ).pipe(
      Schema.decodeTo(
        Schema.Boolean,
        SchemaTransformation.transform({
          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
          encode: (output) => (output ? 'true' : 'false'),
        }),
      ),
    ),
  ),
)
export const QuotaUserParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const UploadTypeParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const UploadProtocolParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
