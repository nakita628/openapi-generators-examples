import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const HttpBodySchema = z
  .object({
    contentType: z
      .string()
      .meta({
        description: 'The HTTP Content-Type header value specifying the content type of the body.',
      })
      .exactOptional(),
    data: z
      .string()
      .meta({ description: 'The HTTP request/response body as raw binary.' })
      .exactOptional(),
    extensions: z
      .array(
        z.record(
          z.string(),
          z
            .any()
            .meta({ description: 'Properties of the object. Contains field @type with type URL.' }),
        ),
      )
      .meta({
        description:
          'Application specific response metadata. Must be set in the first response for streaming APIs.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      "Message that represents an arbitrary HTTP body. It should only be used for payload formats that can't be represented as JSON, such as raw binary or an HTML page. This message can be used both in streaming and non-streaming API methods in the request as well as the response. It can be used as a top-level request field, which is convenient if one wants to extract parameters from either the URL or HTTP template into the request fields and also want access to the raw HTTP body. Example: message GetResourceRequest { // A unique request id. string request_id = 1; // The raw HTTP body is bound to this field. google.api.HttpBody http_body = 2; } service ResourceService { rpc GetResource(GetResourceRequest) returns (google.api.HttpBody); rpc UpdateResource(google.api.HttpBody) returns (google.protobuf.Empty); } Example with streaming methods: service CaldavService { rpc GetCalendar(stream google.api.HttpBody) returns (stream google.api.HttpBody); rpc UpdateCalendar(stream google.api.HttpBody) returns (stream google.api.HttpBody); } Use of this type only changes how the request and response bodies are handled, all other features will continue to work unchanged.",
  })
  .meta({ ref: 'HttpBody' })

export type HttpBody = z.infer<typeof HttpBodySchema>

export const LinkSchema = z
  .object({
    href: z
      .string()
      .meta({ description: 'Target URL of a link. Example: "http://example.com/previous".' })
      .exactOptional(),
    hreflang: z
      .string()
      .meta({ description: 'Language code of a link. Example: "en".' })
      .exactOptional(),
    media: z
      .string()
      .meta({ description: 'Media type of the link destination. Example: "screen".' })
      .exactOptional(),
    rel: z
      .string()
      .meta({ description: 'Relation type of a link. Example: "previous".' })
      .exactOptional(),
    title: z
      .string()
      .meta({ description: 'Title of this link. Example: "title".' })
      .exactOptional(),
    type: z
      .string()
      .meta({ description: 'Content type of the link. Example: "application/json".' })
      .exactOptional(),
    value: z
      .string()
      .meta({
        description: 'URL giving context for the link. Example: "http://example.com/current".',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Links object defined in [section 4.2 of RFC 7483](https://tools.ietf.org/html/rfc7483#section-4.2).',
  })
  .meta({ ref: 'Link' })

export type Link = z.infer<typeof LinkSchema>

export const NoticeSchema = z
  .object({
    description: z
      .array(z.string())
      .meta({ description: 'Description of the notice.' })
      .exactOptional(),
    links: z
      .array(LinkSchema)
      .meta({ description: 'Link to a document containing more information.' })
      .exactOptional(),
    title: z
      .string()
      .meta({ description: 'Title of a notice. Example: "Terms of Service".' })
      .exactOptional(),
    type: z
      .string()
      .meta({
        description:
          'Type values defined in [section 10.2.1 of RFC 7483](https://tools.ietf.org/html/rfc7483#section-10.2.1) specific to a whole response: "result set truncated due to authorization", "result set truncated due to excessive load", "result set truncated due to unexplainable reasons".',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Notices object defined in [section 4.3 of RFC 7483](https://tools.ietf.org/html/rfc7483#section-4.3).',
  })
  .meta({ ref: 'Notice' })

export type Notice = z.infer<typeof NoticeSchema>

export const RdapResponseSchema = z
  .object({
    description: z.array(z.string()).meta({ description: 'Error description.' }).exactOptional(),
    errorCode: z.int32().meta({ description: 'Error HTTP code. Example: "501".' }).exactOptional(),
    jsonResponse: HttpBodySchema.meta({
      description: 'HTTP response with content type set to "application/json+rdap".',
    }).exactOptional(),
    lang: z
      .string()
      .meta({
        description:
          'Error language code. Error response info fields are defined in [section 6 of RFC 7483](https://tools.ietf.org/html/rfc7483#section-6).',
      })
      .exactOptional(),
    notices: z
      .array(NoticeSchema)
      .meta({ description: 'Notices applying to this response.' })
      .exactOptional(),
    rdapConformance: z
      .array(z.string())
      .meta({ description: 'RDAP conformance level.' })
      .exactOptional(),
    title: z.string().meta({ description: 'Error title.' }).exactOptional(),
  })
  .meta({ description: 'Response to a general RDAP query.' })
  .meta({ ref: 'RdapResponse' })

export type RdapResponse = z.infer<typeof RdapResponseSchema>

export const XgafvParamsSchema = resolver(z.enum(['1', '2']))
export const AccessTokenParamsSchema = resolver(z.string())
export const AltParamsSchema = resolver(z.enum(['json', 'media', 'proto']))
export const CallbackParamsSchema = resolver(z.string())
export const FieldsParamsSchema = resolver(z.string())
export const KeyParamsSchema = resolver(z.string())
export const OauthTokenParamsSchema = resolver(z.string())
export const PrettyPrintParamsSchema = resolver(z.stringbool())
export const QuotaUserParamsSchema = resolver(z.string())
export const UploadTypeParamsSchema = resolver(z.string())
export const UploadProtocolParamsSchema = resolver(z.string())
