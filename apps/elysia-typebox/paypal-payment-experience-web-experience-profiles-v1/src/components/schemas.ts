import { t } from 'elysia'

export const ErrorDetails2Schema = t.Object(
  {
    field: t.String({ description: 'The name of the field that caused the error.' }),
    issue: t.String({ description: 'The reason for the error.' }),
  },
  {
    title: 'Error Details',
    description: 'The error details. Required for client-side `4XX` errors.',
  },
)

export const ErrorDetailsListSchema = t.Array(ErrorDetails2Schema, {
  description: 'An array of additional details for the error.',
  readOnly: true,
})

export const ErrorSchema = t.Object(
  {
    name: t.Readonly(
      t.String({ description: 'The human-readable, unique name of the error.', readOnly: true }),
    ),
    debug_id: t.ReadonlyOptional(
      t.String({
        description: 'The PayPal internal ID. Used for correlation purposes.',
        readOnly: true,
      }),
    ),
    message: t.Readonly(
      t.String({ description: 'The message that describes the error.', readOnly: true }),
    ),
    information_link: t.Readonly(
      t.String({
        description: 'The URI to detailed information related to this error for the developer.',
        readOnly: true,
      }),
    ),
    details: t.Optional(ErrorDetailsListSchema),
  },
  { title: 'Error', description: 'The error information.' },
)

export const ErrorLocationSchema = t.UnionEnum(['body', 'path', 'query'], {
  description:
    'The location of the field that caused the error. Value is `body`, `path`, or `query`.',
  default: 'body',
})

export const ErrorDetailsSchema = t.Object(
  {
    field: t.Optional(
      t.String({
        description:
          "The field that caused the error. If this field is in the body, set this value to the field's JSON pointer value. Required for client-side errors.",
      }),
    ),
    value: t.Optional(t.String({ description: 'The value of the field that caused the error.' })),
    location: t.Optional(ErrorLocationSchema),
    issue: t.String({ description: 'The unique, fine-grained application-level error code.' }),
    description: t.Optional(
      t.String({
        description:
          'The human-readable description for an issue. The description can change over the lifetime of an API, so clients must not depend on this value.',
      }),
    ),
  },
  {
    title: 'Error Details',
    description: 'The error details. Required for client-side `4XX` errors.',
  },
)

export const ErrorLinkDescriptionSchema = t.Object(
  {
    href: t.String({
      pattern: '^.*$',
      minLength: 0,
      maxLength: 20000,
      description:
        'The complete target URL. To make the related call, combine the method with this [URI Template-formatted](https://tools.ietf.org/html/rfc6570) link. For pre-processing, include the `$`, `(`, and `)` characters. The `href` is the key HATEOAS component that links a completed call with a subsequent call.',
    }),
    rel: t.String({
      pattern: '^.*$',
      minLength: 0,
      maxLength: 100,
      description:
        'The [link relation type](https://tools.ietf.org/html/rfc5988#section-4), which serves as an ID for a link that unambiguously describes the semantics of the link. See [Link Relations](https://www.iana.org/assignments/link-relations/link-relations.xhtml).',
    }),
    method: t.Optional(
      t.UnionEnum(['GET', 'POST', 'PUT', 'DELETE', 'PATCH'], {
        description: 'The HTTP method required to make the related call.',
        default: undefined,
      }),
    ),
  },
  {
    title: 'Link Description',
    description:
      'The request-related [HATEOAS link](/api/rest/responses/#hateoas-links) information.',
  },
)

export const Error400Schema = t.Object(
  {
    name: t.Optional(t.Literal('INVALID_REQUEST')),
    message: t.Optional(
      t.Literal('Request is not well-formed, syntactically incorrect, or violates schema.'),
    ),
    details: t.Optional(t.Array(ErrorDetailsSchema)),
    debug_id: t.Optional(
      t.String({ description: 'The PayPal internal ID. Used for correlation purposes.' }),
    ),
    links: t.Optional(
      t.Array(ErrorLinkDescriptionSchema, {
        minItems: 0,
        maxItems: 10000,
        description:
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
      }),
    ),
  },
  {
    title: 'Bad Request Error',
    description: 'Request is not well-formed, syntactically incorrect, or violates schema.',
  },
)

export const Error401Schema = t.Object(
  {
    name: t.Optional(t.Literal('AUTHENTICATION_FAILURE')),
    message: t.Optional(
      t.Literal(
        'Authentication failed due to missing authorization header, or invalid authentication credentials.',
      ),
    ),
    details: t.Optional(t.Array(ErrorDetailsSchema)),
    debug_id: t.Optional(
      t.String({ description: 'The PayPal internal ID. Used for correlation purposes.' }),
    ),
    links: t.Optional(
      t.Array(ErrorLinkDescriptionSchema, {
        minItems: 0,
        maxItems: 10000,
        description:
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
      }),
    ),
  },
  {
    title: 'Unauthorized Error',
    description:
      'Authentication failed due to missing Authorization header, or invalid authentication credentials.',
  },
)

export const Error403Schema = t.Object(
  {
    name: t.Optional(t.Literal('NOT_AUTHORIZED')),
    message: t.Optional(t.Literal('Authorization failed due to insufficient permissions.')),
    details: t.Optional(t.Array(ErrorDetailsSchema)),
    debug_id: t.Optional(
      t.String({ description: 'The PayPal internal ID. Used for correlation purposes.' }),
    ),
    links: t.Optional(
      t.Array(ErrorLinkDescriptionSchema, {
        minItems: 0,
        maxItems: 10000,
        description:
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
      }),
    ),
  },
  {
    title: 'Not Authorized Error',
    description:
      'The client is not authorized to access this resource, although it may have valid credentials. ',
  },
)

export const Error404Schema = t.Object(
  {
    name: t.Optional(t.Literal('RESOURCE_NOT_FOUND')),
    message: t.Optional(t.Literal('The specified resource does not exist.')),
    details: t.Optional(t.Array(ErrorDetailsSchema)),
    debug_id: t.Optional(
      t.String({ description: 'The PayPal internal ID. Used for correlation purposes.' }),
    ),
    links: t.Optional(
      t.Array(ErrorLinkDescriptionSchema, {
        minItems: 0,
        maxItems: 10000,
        description:
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
      }),
    ),
  },
  {
    title: 'Not found Error',
    description:
      'The server has not found anything matching the request URI. This either means that the URI is incorrect or the resource is not available.',
  },
)

export const Error409Schema = t.Object(
  {
    name: t.Optional(t.Literal('RESOURCE_CONFLICT')),
    message: t.Optional(
      t.Literal('The server has detected a conflict while processing this request.'),
    ),
    details: t.Optional(t.Array(ErrorDetailsSchema)),
    debug_id: t.Optional(
      t.String({ description: 'The PayPal internal ID. Used for correlation purposes.' }),
    ),
    links: t.Optional(
      t.Array(ErrorLinkDescriptionSchema, {
        minItems: 0,
        maxItems: 10000,
        description:
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
      }),
    ),
  },
  {
    title: 'Resource Conflict Error',
    description: 'The server has detected a conflict while processing this request.',
  },
)

export const Error415Schema = t.Object(
  {
    name: t.Optional(t.Literal('UNSUPPORTED_MEDIA_TYPE')),
    message: t.Optional(t.Literal("The server does not support the request payload's media type.")),
    details: t.Optional(t.Array(ErrorDetailsSchema)),
    debug_id: t.Optional(
      t.String({ description: 'The PayPal internal ID. Used for correlation purposes.' }),
    ),
    links: t.Optional(
      t.Array(ErrorLinkDescriptionSchema, {
        minItems: 0,
        maxItems: 10000,
        description:
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
      }),
    ),
  },
  {
    title: 'Unsupported Media Type Error',
    description: "The server does not support the request payload's media type.",
  },
)

export const Error422Schema = t.Object(
  {
    name: t.Optional(t.Literal('UNPROCESSABLE_ENTITY')),
    message: t.Optional(
      t.Literal(
        'The requested action could not be performed, semantically incorrect, or failed business validation.',
      ),
    ),
    details: t.Optional(t.Array(ErrorDetailsSchema)),
    debug_id: t.Optional(
      t.String({ description: 'The PayPal internal ID. Used for correlation purposes.' }),
    ),
    links: t.Optional(
      t.Array(ErrorLinkDescriptionSchema, {
        minItems: 0,
        maxItems: 10000,
        description:
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
      }),
    ),
  },
  {
    title: 'Unprocessable Entity Error',
    description:
      'The requested action cannot be performed and may require interaction with APIs or processes outside of the current request. This is distinct from a 500 response in that there are no systemic problems limiting the API from performing the request.',
  },
)

export const Error500Schema = t.Object(
  {
    name: t.Optional(t.Literal('INTERNAL_SERVER_ERROR')),
    message: t.Optional(t.Literal('An internal server error occurred.')),
    debug_id: t.Optional(
      t.String({ description: 'The PayPal internal ID. Used for correlation purposes.' }),
    ),
    links: t.Optional(
      t.Array(ErrorLinkDescriptionSchema, {
        minItems: 0,
        maxItems: 10000,
        description:
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
      }),
    ),
  },
  {
    example: {
      name: 'INTERNAL_SERVER_ERROR',
      message: 'An internal server error occurred.',
      debug_id: '90957fca61718',
      links: [
        {
          href: 'https://developer.paypal.com/api/orders/v2/#error-INTERNAL_SERVER_ERROR',
          rel: 'information_link',
        },
      ],
    },
    title: 'Internal Server Error',
    description:
      'This is either a system or application error, and generally indicates that although the client appeared to provide a correct request, something unexpected has gone wrong on the server.',
  },
)

export const Error503Schema = t.Object(
  {
    name: t.Optional(t.Literal('SERVICE_UNAVAILABLE')),
    message: t.Optional(t.Literal('Service Unavailable.')),
    debug_id: t.Optional(
      t.String({ description: 'The PayPal internal ID. Used for correlation purposes.' }),
    ),
    links: t.Optional(
      t.Array(ErrorLinkDescriptionSchema, {
        minItems: 0,
        maxItems: 10000,
        description:
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
      }),
    ),
  },
  {
    example: {
      name: 'SERVICE_UNAVAILABLE',
      message: 'Service Unavailable.',
      debug_id: '90957fca61718',
      information_link:
        'https://developer.paypal.com/docs/api/orders/v2/#error-SERVICE_UNAVAILABLE',
    },
    title: 'Service Unavailable Error',
    description:
      'The server is temporarily unable to handle the request, for example, because of planned maintenance or downtime.',
  },
)

export const ErrorDefaultSchema = t.Union(
  [
    Error400Schema,
    Error401Schema,
    Error403Schema,
    Error404Schema,
    Error409Schema,
    Error415Schema,
    Error422Schema,
    Error500Schema,
    Error503Schema,
  ],
  { description: 'The default error response.' },
)

export const FlowConfigSchema = t.Object(
  {
    landing_page_type: t.Optional(
      t.UnionEnum(['login', 'billing'], {
        description:
          'The type of landing page to display on the PayPal site for user checkout. To use the non-PayPal account landing page, set to `Billing`. To use the PayPal account login landing page, set to `Login`.',
        default: undefined,
      }),
    ),
    bank_txn_pending_url: t.Optional(
      t.String({
        format: 'uri',
        minLength: 1,
        maxLength: 127,
        description:
          'The merchant site URL to display after a bank transfer payment. In Germany, valid only for the Giropay payment method or bank transfer payment method.',
      }),
    ),
    user_action: t.Optional(
      t.Literal('COMMIT', {
        description:
          'Presents either the **Continue** or **Pay Now** checkout flow to the customer.<br/><br/>Default is **Continue**, or `user_action=continue`. When you do not know the final payment amount, accept this default flow, which redirects the customer to the PayPal payment page with the **Continue** button. When the customer clicks **Continue**, the customer can change the payment amount.<br/><br/> When you know the final payment amount, set `user_action=commit` to choose the **Pay Now** flow, which redirects the customer to the PayPal payment page with the **Pay Now** button. When the customer clicks **Pay Now**, the payment is processed immediately.',
      }),
    ),
    return_uri_http_method: t.Optional(
      t.UnionEnum(['GET', 'POST'], {
        description:
          'The HTTP method to use to redirect the customer to a return URL. Value is `GET` or `POST`.',
        default: undefined,
      }),
    ),
  },
  { title: 'Flow Configuration', description: 'The flow configuration parameters.' },
)

export const InputFieldsSchema = t.Object(
  {
    no_shipping: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 2,
        description:
          "Indicates whether PayPal displays shipping address fields on the experience pages. Value is:<ul><li><code>0</code>. Displays the shipping address on the PayPal pages.</li><li><code>1</code>. Redacts shipping address fields from the PayPal pages. For digital goods, this field is required and must be <code>1</code>.</li><li><code>2</code>. Gets the shipping address from the customer's account profile.</li></ul>",
      }),
    ),
    address_override: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 1,
        description:
          'Indicates whether to display the shipping address that is passed to this call rather than the one on file for this buyer on the PayPal experience pages. Value is:<ul><li><code>0</code>. Displays the shipping address on file.</li><li><code>1</code>. Displays the shipping address specified in this call. the customer cannot edit this shipping address.</li></ul>',
      }),
    ),
  },
  { title: 'Input Field Customization', description: 'The input field customization parameters.' },
)

export const PatchSchema = t.Object(
  {
    op: t.UnionEnum(['add', 'remove', 'replace', 'move', 'copy', 'test'], {
      description: 'The operation.',
      default: undefined,
    }),
    path: t.Optional(
      t.String({
        description:
          'The <a href="https://tools.ietf.org/html/rfc6901">JSON Pointer</a> to the target document location at which to complete the operation.',
      }),
    ),
    value: t.Optional(
      t.Union([
        t.Union([
          t.Number({
            title: 'Patch Value',
            description:
              'The value to apply. The <code>remove</code> operation does not require a value.',
          }),
          t.Integer({
            maximum: 9007199254740991,
            title: 'Patch Value',
            description:
              'The value to apply. The <code>remove</code> operation does not require a value.',
          }),
          t.String({
            title: 'Patch Value',
            description:
              'The value to apply. The <code>remove</code> operation does not require a value.',
          }),
          t.Boolean({
            title: 'Patch Value',
            description:
              'The value to apply. The <code>remove</code> operation does not require a value.',
          }),
          t.Array(t.Unknown(), {
            title: 'Patch Value',
            description:
              'The value to apply. The <code>remove</code> operation does not require a value.',
          }),
          t.Object(
            {},
            {
              title: 'Patch Value',
              description:
                'The value to apply. The <code>remove</code> operation does not require a value.',
            },
          ),
        ]),
        t.Null(),
      ]),
    ),
    from: t.Optional(
      t.String({
        description:
          'The <a href="https://tools.ietf.org/html/rfc6901">JSON Pointer</a> to the target document location from which to move the value. Required for the <code>move</code> operation.',
      }),
    ),
  },
  { title: 'Patch', description: 'The JSON patch object to apply partial updates to resources.' },
)

export const PatchRequestSchema = t.Array(PatchSchema, {
  title: 'Patch Request',
  description: 'An array of JSON patch objects to apply partial updates to resources.',
})

export const PresentationSchema = t.Object(
  {
    brand_name: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 127,
        description:
          'A label that overrides the business name in the PayPal account on the PayPal pages. Character length and limitations: 127 single-byte alphanumeric characters.',
      }),
    ),
    logo_image: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 127,
        description:
          "A URL to the logo image. A valid media type is `.gif`, `.jpg`, or `.png`. The image's maximum width is 190 pixels and maximum height is 60 pixels. PayPal crops images that are larger. PayPal places your logo image at the top of the cart review area. PayPal recommends that you store the image on a secure (HTTPS) server. Otherwise, web browsers display a message that checkout pages contain non-secure items. Character length and limitations: 127 single-byte alphanumeric characters.",
      }),
    ),
    locale_code: t.Optional(
      t.String({
        minLength: 2,
        maxLength: 5,
        description:
          'The locale of pages that the PayPal payment experience displays. A valid value is `AU`, `AT`, `BE`, `BR`, `CA`, `CH`, `CN`, `DE`, `ES`, `GB`, `FR`, `IT`, `NL`, `PL`, `PT`, `RU`, or `US`. A 5-character code is also valid for languages in these countries: `da_DK`, `he_IL`, `id_ID`, `ja_JP`, `no_NO`, `pt_BR`, `ru_RU`, `sv_SE`, `th_TH`, `zh_CN`, `zh_HK`, or `zh_TW`.',
      }),
    ),
  },
  { title: 'Style and Presentation', description: 'The style and presentation parameters.' },
)

export const WebProfileSchema = t.Object(
  {
    id: t.ReadonlyOptional(
      t.String({
        minLength: 22,
        maxLength: 22,
        description: 'The ID of the web experience profile.',
        readOnly: true,
      }),
    ),
    name: t.String({
      minLength: 1,
      maxLength: 50,
      description:
        'The web experience profile name. Must be unique for a set of profiles for a merchant.',
    }),
    temporary: t.Optional(
      t.Boolean({
        description:
          'Indicates whether the profile persists for three hours or permanently. To persist the profile permanently, set to `false`. To persist the profile for three hours, set to `true`.',
      }),
    ),
    flow_config: t.Optional(FlowConfigSchema),
    input_fields: t.Optional(InputFieldsSchema),
    presentation: t.Optional(PresentationSchema),
  },
  { title: 'Web Profile', description: 'A payment web experience profile.' },
)

export const WebProfileListSchema = t.Array(WebProfileSchema, {
  minItems: 1,
  maxItems: 20,
  title: 'Web Profile List',
  description: 'An array of web profiles.',
})
