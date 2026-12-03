import { Type, Codec, type Static } from 'typebox'

export const HttpBodySchema = Type.Object(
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
      Type.Array(
        Type.Record(
          Type.String(),
          Type.Any({
            description: 'Properties of the object. Contains field @type with type URL.',
          }),
        ),
        {
          description:
            'Application specific response metadata. Must be set in the first response for streaming APIs.',
        },
      ),
    ),
  },
  {
    description:
      "Message that represents an arbitrary HTTP body. It should only be used for payload formats that can't be represented as JSON, such as raw binary or an HTML page. This message can be used both in streaming and non-streaming API methods in the request as well as the response. It can be used as a top-level request field, which is convenient if one wants to extract parameters from either the URL or HTTP template into the request fields and also want access to the raw HTTP body. Example: message GetResourceRequest { // A unique request id. string request_id = 1; // The raw HTTP body is bound to this field. google.api.HttpBody http_body = 2; } service ResourceService { rpc GetResource(GetResourceRequest) returns (google.api.HttpBody); rpc UpdateResource(google.api.HttpBody) returns (google.protobuf.Empty); } Example with streaming methods: service CaldavService { rpc GetCalendar(stream google.api.HttpBody) returns (stream google.api.HttpBody); rpc UpdateCalendar(stream google.api.HttpBody) returns (stream google.api.HttpBody); } Use of this type only changes how the request and response bodies are handled, all other features will continue to work unchanged.",
  },
)

export type HttpBody = Static<typeof HttpBodySchema>

export const LinkSchema = Type.Object(
  {
    href: Type.Optional(
      Type.String({ description: 'Target URL of a link. Example: "http://example.com/previous".' }),
    ),
    hreflang: Type.Optional(
      Type.String({ description: 'Language code of a link. Example: "en".' }),
    ),
    media: Type.Optional(
      Type.String({ description: 'Media type of the link destination. Example: "screen".' }),
    ),
    rel: Type.Optional(
      Type.String({ description: 'Relation type of a link. Example: "previous".' }),
    ),
    title: Type.Optional(Type.String({ description: 'Title of this link. Example: "title".' })),
    type: Type.Optional(
      Type.String({ description: 'Content type of the link. Example: "application/json".' }),
    ),
    value: Type.Optional(
      Type.String({
        description: 'URL giving context for the link. Example: "http://example.com/current".',
      }),
    ),
  },
  {
    description:
      'Links object defined in [section 4.2 of RFC 7483](https://tools.ietf.org/html/rfc7483#section-4.2).',
  },
)

export type Link = Static<typeof LinkSchema>

export const NoticeSchema = Type.Object(
  {
    description: Type.Optional(
      Type.Array(Type.String(), { description: 'Description of the notice.' }),
    ),
    links: Type.Optional(
      Type.Array(LinkSchema, { description: 'Link to a document containing more information.' }),
    ),
    title: Type.Optional(
      Type.String({ description: 'Title of a notice. Example: "Terms of Service".' }),
    ),
    type: Type.Optional(
      Type.String({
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

export type Notice = Static<typeof NoticeSchema>

export const RdapResponseSchema = Type.Object(
  {
    description: Type.Optional(Type.Array(Type.String(), { description: 'Error description.' })),
    errorCode: Type.Optional(Type.Integer({ description: 'Error HTTP code. Example: "501".' })),
    jsonResponse: Type.Optional(HttpBodySchema),
    lang: Type.Optional(
      Type.String({
        description:
          'Error language code. Error response info fields are defined in [section 6 of RFC 7483](https://tools.ietf.org/html/rfc7483#section-6).',
      }),
    ),
    notices: Type.Optional(
      Type.Array(NoticeSchema, { description: 'Notices applying to this response.' }),
    ),
    rdapConformance: Type.Optional(
      Type.Array(Type.String(), { description: 'RDAP conformance level.' }),
    ),
    title: Type.Optional(Type.String({ description: 'Error title.' })),
  },
  { description: 'Response to a general RDAP query.' },
)

export type RdapResponse = Static<typeof RdapResponseSchema>

export const XgafvParamsSchema = Type.Union([Type.Literal('1'), Type.Literal('2')])
export const AccessTokenParamsSchema = Type.String()
export const AltParamsSchema = Type.Union([
  Type.Literal('json'),
  Type.Literal('media'),
  Type.Literal('proto'),
])
export const CallbackParamsSchema = Type.String()
export const FieldsParamsSchema = Type.String()
export const KeyParamsSchema = Type.String()
export const OauthTokenParamsSchema = Type.String()
export const PrettyPrintParamsSchema = Codec(
  Type.String({
    pattern:
      '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
  }),
)
  .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
  .Encode((value) => (value ? 'true' : 'false'))
export const QuotaUserParamsSchema = Type.String()
export const UploadTypeParamsSchema = Type.String()
export const UploadProtocolParamsSchema = Type.String()
