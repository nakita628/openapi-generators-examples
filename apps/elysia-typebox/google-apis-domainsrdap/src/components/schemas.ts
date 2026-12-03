import { t } from 'elysia'

export const HttpBodySchema = t.Object(
  {
    contentType: t.Optional(
      t.String({
        description: 'The HTTP Content-Type header value specifying the content type of the body.',
      }),
    ),
    data: t.Optional(
      t.String({ format: 'byte', description: 'The HTTP request/response body as raw binary.' }),
    ),
    extensions: t.Optional(
      t.Array(t.Record(t.String(), t.Unknown()), {
        description:
          'Application specific response metadata. Must be set in the first response for streaming APIs.',
      }),
    ),
  },
  {
    description:
      "Message that represents an arbitrary HTTP body. It should only be used for payload formats that can't be represented as JSON, such as raw binary or an HTML page. This message can be used both in streaming and non-streaming API methods in the request as well as the response. It can be used as a top-level request field, which is convenient if one wants to extract parameters from either the URL or HTTP template into the request fields and also want access to the raw HTTP body. Example: message GetResourceRequest { // A unique request id. string request_id = 1; // The raw HTTP body is bound to this field. google.api.HttpBody http_body = 2; } service ResourceService { rpc GetResource(GetResourceRequest) returns (google.api.HttpBody); rpc UpdateResource(google.api.HttpBody) returns (google.protobuf.Empty); } Example with streaming methods: service CaldavService { rpc GetCalendar(stream google.api.HttpBody) returns (stream google.api.HttpBody); rpc UpdateCalendar(stream google.api.HttpBody) returns (stream google.api.HttpBody); } Use of this type only changes how the request and response bodies are handled, all other features will continue to work unchanged.",
  },
)

export const LinkSchema = t.Object(
  {
    href: t.Optional(
      t.String({ description: 'Target URL of a link. Example: "http://example.com/previous".' }),
    ),
    hreflang: t.Optional(t.String({ description: 'Language code of a link. Example: "en".' })),
    media: t.Optional(
      t.String({ description: 'Media type of the link destination. Example: "screen".' }),
    ),
    rel: t.Optional(t.String({ description: 'Relation type of a link. Example: "previous".' })),
    title: t.Optional(t.String({ description: 'Title of this link. Example: "title".' })),
    type: t.Optional(
      t.String({ description: 'Content type of the link. Example: "application/json".' }),
    ),
    value: t.Optional(
      t.String({
        description: 'URL giving context for the link. Example: "http://example.com/current".',
      }),
    ),
  },
  {
    description:
      'Links object defined in [section 4.2 of RFC 7483](https://tools.ietf.org/html/rfc7483#section-4.2).',
  },
)

export const NoticeSchema = t.Object(
  {
    description: t.Optional(t.Array(t.String(), { description: 'Description of the notice.' })),
    links: t.Optional(
      t.Array(LinkSchema, { description: 'Link to a document containing more information.' }),
    ),
    title: t.Optional(t.String({ description: 'Title of a notice. Example: "Terms of Service".' })),
    type: t.Optional(
      t.String({
        description:
          'Type values defined in [section 10.2.1 of RFC 7483](https://tools.ietf.org/html/rfc7483#section-10.2.1) specific to a whole response: "result set truncated due to authorization", "result set truncated due to excessive load", "result set truncated due to unexplainable reasons".',
      }),
    ),
  },
  {
    description:
      'Notices object defined in [section 4.3 of RFC 7483](https://tools.ietf.org/html/rfc7483#section-4.3).',
  },
)

export const RdapResponseSchema = t.Object(
  {
    description: t.Optional(t.Array(t.String(), { description: 'Error description.' })),
    errorCode: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Error HTTP code. Example: "501".',
      }),
    ),
    jsonResponse: t.Optional(HttpBodySchema),
    lang: t.Optional(
      t.String({
        description:
          'Error language code. Error response info fields are defined in [section 6 of RFC 7483](https://tools.ietf.org/html/rfc7483#section-6).',
      }),
    ),
    notices: t.Optional(
      t.Array(NoticeSchema, { description: 'Notices applying to this response.' }),
    ),
    rdapConformance: t.Optional(t.Array(t.String(), { description: 'RDAP conformance level.' })),
    title: t.Optional(t.String({ description: 'Error title.' })),
  },
  { description: 'Response to a general RDAP query.' },
)
