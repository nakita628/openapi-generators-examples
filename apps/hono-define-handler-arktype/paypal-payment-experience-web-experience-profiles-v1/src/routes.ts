import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const ErrorDetails2Schema = type({
  field: type('string').describe('The name of the field that caused the error.'),
  issue: type('string').describe('The reason for the error.'),
}).describe('The error details. Required for client-side `4XX` errors.')

export type ErrorDetails2 = typeof ErrorDetails2Schema.infer

export const ErrorDetailsListSchema = type(ErrorDetails2Schema)
  .array()
  .describe('An array of additional details for the error.')

export type ErrorDetailsList = typeof ErrorDetailsListSchema.infer

export const ErrorSchema = type({
  name: type('string').describe('The human-readable, unique name of the error.'),
  'debug_id?': type('string').describe('The PayPal internal ID. Used for correlation purposes.'),
  message: type('string').describe('The message that describes the error.'),
  information_link: type('string').describe(
    'The URI to detailed information related to this error for the developer.',
  ),
  'details?': ErrorDetailsListSchema,
}).describe('The error information.')

export type Error = typeof ErrorSchema.infer

export const ErrorLocationSchema = type("'body' | 'path' | 'query'").describe(
  'The location of the field that caused the error. Value is `body`, `path`, or `query`.',
)

export type ErrorLocation = typeof ErrorLocationSchema.infer

export const ErrorDetailsSchema = type({
  'field?': type('string').describe(
    "The field that caused the error. If this field is in the body, set this value to the field's JSON pointer value. Required for client-side errors.",
  ),
  'value?': type('string').describe('The value of the field that caused the error.'),
  'location?': ErrorLocationSchema,
  issue: type('string').describe('The unique, fine-grained application-level error code.'),
  'description?': type('string').describe(
    'The human-readable description for an issue. The description can change over the lifetime of an API, so clients must not depend on this value.',
  ),
}).describe('The error details. Required for client-side `4XX` errors.')

export type ErrorDetails = typeof ErrorDetailsSchema.infer

export const ErrorLinkDescriptionSchema = type({
  href: type('string')
    .and(/^.*$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 20000 || ctx.mustBe('at most 20000 characters'))
    .describe(
      'The complete target URL. To make the related call, combine the method with this [URI Template-formatted](https://tools.ietf.org/html/rfc6570) link. For pre-processing, include the `$`, `(`, and `)` characters. The `href` is the key HATEOAS component that links a completed call with a subsequent call.',
    ),
  rel: type('string')
    .and(/^.*$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
    .describe(
      'The [link relation type](https://tools.ietf.org/html/rfc5988#section-4), which serves as an ID for a link that unambiguously describes the semantics of the link. See [Link Relations](https://www.iana.org/assignments/link-relations/link-relations.xhtml).',
    ),
  'method?': type("'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH'").describe(
    'The HTTP method required to make the related call.',
  ),
}).describe('The request-related [HATEOAS link](/api/rest/responses/#hateoas-links) information.')

export type ErrorLinkDescription = typeof ErrorLinkDescriptionSchema.infer

export const Error400Schema = type({
  'name?': "'INVALID_REQUEST'",
  'message?': "'Request is not well-formed, syntactically incorrect, or violates schema.'",
  'details?': type(ErrorDetailsSchema).array(),
  'debug_id?': type('string').describe('The PayPal internal ID. Used for correlation purposes.'),
  'links?': type(type(ErrorLinkDescriptionSchema).array())
    .and(type('0 <= unknown[] <= 10000'))
    .describe(
      'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
    ),
}).describe('Request is not well-formed, syntactically incorrect, or violates schema.')

export type Error400 = typeof Error400Schema.infer

export const Error401Schema = type({
  'name?': "'AUTHENTICATION_FAILURE'",
  'message?':
    "'Authentication failed due to missing authorization header, or invalid authentication credentials.'",
  'details?': type(ErrorDetailsSchema).array(),
  'debug_id?': type('string').describe('The PayPal internal ID. Used for correlation purposes.'),
  'links?': type(type(ErrorLinkDescriptionSchema).array())
    .and(type('0 <= unknown[] <= 10000'))
    .describe(
      'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
    ),
}).describe(
  'Authentication failed due to missing Authorization header, or invalid authentication credentials.',
)

export type Error401 = typeof Error401Schema.infer

export const Error403Schema = type({
  'name?': "'NOT_AUTHORIZED'",
  'message?': "'Authorization failed due to insufficient permissions.'",
  'details?': type(ErrorDetailsSchema).array(),
  'debug_id?': type('string').describe('The PayPal internal ID. Used for correlation purposes.'),
  'links?': type(type(ErrorLinkDescriptionSchema).array())
    .and(type('0 <= unknown[] <= 10000'))
    .describe(
      'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
    ),
}).describe(
  'The client is not authorized to access this resource, although it may have valid credentials. ',
)

export type Error403 = typeof Error403Schema.infer

export const Error404Schema = type({
  'name?': "'RESOURCE_NOT_FOUND'",
  'message?': "'The specified resource does not exist.'",
  'details?': type(ErrorDetailsSchema).array(),
  'debug_id?': type('string').describe('The PayPal internal ID. Used for correlation purposes.'),
  'links?': type(type(ErrorLinkDescriptionSchema).array())
    .and(type('0 <= unknown[] <= 10000'))
    .describe(
      'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
    ),
}).describe(
  'The server has not found anything matching the request URI. This either means that the URI is incorrect or the resource is not available.',
)

export type Error404 = typeof Error404Schema.infer

export const Error409Schema = type({
  'name?': "'RESOURCE_CONFLICT'",
  'message?': "'The server has detected a conflict while processing this request.'",
  'details?': type(ErrorDetailsSchema).array(),
  'debug_id?': type('string').describe('The PayPal internal ID. Used for correlation purposes.'),
  'links?': type(type(ErrorLinkDescriptionSchema).array())
    .and(type('0 <= unknown[] <= 10000'))
    .describe(
      'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
    ),
}).describe('The server has detected a conflict while processing this request.')

export type Error409 = typeof Error409Schema.infer

export const Error415Schema = type({
  'name?': "'UNSUPPORTED_MEDIA_TYPE'",
  'message?': type.enumerated("The server does not support the request payload's media type."),
  'details?': type(ErrorDetailsSchema).array(),
  'debug_id?': type('string').describe('The PayPal internal ID. Used for correlation purposes.'),
  'links?': type(type(ErrorLinkDescriptionSchema).array())
    .and(type('0 <= unknown[] <= 10000'))
    .describe(
      'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
    ),
}).describe("The server does not support the request payload's media type.")

export type Error415 = typeof Error415Schema.infer

export const Error422Schema = type({
  'name?': "'UNPROCESSABLE_ENTITY'",
  'message?':
    "'The requested action could not be performed, semantically incorrect, or failed business validation.'",
  'details?': type(ErrorDetailsSchema).array(),
  'debug_id?': type('string').describe('The PayPal internal ID. Used for correlation purposes.'),
  'links?': type(type(ErrorLinkDescriptionSchema).array())
    .and(type('0 <= unknown[] <= 10000'))
    .describe(
      'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
    ),
}).describe(
  'The requested action cannot be performed and may require interaction with APIs or processes outside of the current request. This is distinct from a 500 response in that there are no systemic problems limiting the API from performing the request.',
)

export type Error422 = typeof Error422Schema.infer

export const Error500Schema = type({
  'name?': "'INTERNAL_SERVER_ERROR'",
  'message?': "'An internal server error occurred.'",
  'debug_id?': type('string').describe('The PayPal internal ID. Used for correlation purposes.'),
  'links?': type(type(ErrorLinkDescriptionSchema).array())
    .and(type('0 <= unknown[] <= 10000'))
    .describe(
      'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
    ),
}).describe(
  'This is either a system or application error, and generally indicates that although the client appeared to provide a correct request, something unexpected has gone wrong on the server.',
)

export type Error500 = typeof Error500Schema.infer

export const Error503Schema = type({
  'name?': "'SERVICE_UNAVAILABLE'",
  'message?': "'Service Unavailable.'",
  'debug_id?': type('string').describe('The PayPal internal ID. Used for correlation purposes.'),
  'links?': type(type(ErrorLinkDescriptionSchema).array())
    .and(type('0 <= unknown[] <= 10000'))
    .describe(
      'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
    ),
}).describe(
  'The server is temporarily unable to handle the request, for example, because of planned maintenance or downtime.',
)

export type Error503 = typeof Error503Schema.infer

export const ErrorDefaultSchema = type(
  type(
    type(
      type(
        type(
          type(type(type(Error400Schema).or(Error401Schema)).or(Error403Schema)).or(Error404Schema),
        ).or(Error409Schema),
      ).or(Error415Schema),
    ).or(Error422Schema),
  ).or(Error500Schema),
)
  .or(Error503Schema)
  .describe('The default error response.')

export type ErrorDefault = typeof ErrorDefaultSchema.infer

export const FlowConfigSchema = type({
  'landing_page_type?': type("'login' | 'billing'").describe(
    'The type of landing page to display on the PayPal site for user checkout. To use the non-PayPal account landing page, set to `Billing`. To use the PayPal account login landing page, set to `Login`.',
  ),
  'bank_txn_pending_url?': type('string.url')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 127 || ctx.mustBe('at most 127 characters'))
    .describe(
      'The merchant site URL to display after a bank transfer payment. In Germany, valid only for the Giropay payment method or bank transfer payment method.',
    ),
  'user_action?': type("'COMMIT'").describe(
    'Presents either the **Continue** or **Pay Now** checkout flow to the customer.<br/><br/>Default is **Continue**, or `user_action=continue`. When you do not know the final payment amount, accept this default flow, which redirects the customer to the PayPal payment page with the **Continue** button. When the customer clicks **Continue**, the customer can change the payment amount.<br/><br/> When you know the final payment amount, set `user_action=commit` to choose the **Pay Now** flow, which redirects the customer to the PayPal payment page with the **Pay Now** button. When the customer clicks **Pay Now**, the payment is processed immediately.',
  ),
  'return_uri_http_method?': type("'GET' | 'POST'").describe(
    'The HTTP method to use to redirect the customer to a return URL. Value is `GET` or `POST`.',
  ),
}).describe('The flow configuration parameters.')

export type FlowConfig = typeof FlowConfigSchema.infer

export const InputFieldsSchema = type({
  'no_shipping?': type('number.integer >= 0 & number.integer <= 2').describe(
    "Indicates whether PayPal displays shipping address fields on the experience pages. Value is:<ul><li><code>0</code>. Displays the shipping address on the PayPal pages.</li><li><code>1</code>. Redacts shipping address fields from the PayPal pages. For digital goods, this field is required and must be <code>1</code>.</li><li><code>2</code>. Gets the shipping address from the customer's account profile.</li></ul>",
  ),
  'address_override?': type('number.integer >= 0 & number.integer <= 1').describe(
    'Indicates whether to display the shipping address that is passed to this call rather than the one on file for this buyer on the PayPal experience pages. Value is:<ul><li><code>0</code>. Displays the shipping address on file.</li><li><code>1</code>. Displays the shipping address specified in this call. the customer cannot edit this shipping address.</li></ul>',
  ),
}).describe('The input field customization parameters.')

export type InputFields = typeof InputFieldsSchema.infer

export const PatchSchema = type({
  op: type("'add' | 'remove' | 'replace' | 'move' | 'copy' | 'test'").describe('The operation.'),
  'path?': type('string').describe(
    'The <a href="https://tools.ietf.org/html/rfc6901">JSON Pointer</a> to the target document location at which to complete the operation.',
  ),
  'value?': type('string | null').describe(
    'The value to apply. The <code>remove</code> operation does not require a value.',
  ),
  'from?': type('string').describe(
    'The <a href="https://tools.ietf.org/html/rfc6901">JSON Pointer</a> to the target document location from which to move the value. Required for the <code>move</code> operation.',
  ),
}).describe('The JSON patch object to apply partial updates to resources.')

export type Patch = typeof PatchSchema.infer

export const PatchRequestSchema = type(PatchSchema)
  .array()
  .describe('An array of JSON patch objects to apply partial updates to resources.')

export type PatchRequest = typeof PatchRequestSchema.infer

export const PresentationSchema = type({
  'brand_name?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 127 || ctx.mustBe('at most 127 characters'))
    .describe(
      'A label that overrides the business name in the PayPal account on the PayPal pages. Character length and limitations: 127 single-byte alphanumeric characters.',
    ),
  'logo_image?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 127 || ctx.mustBe('at most 127 characters'))
    .describe(
      "A URL to the logo image. A valid media type is `.gif`, `.jpg`, or `.png`. The image's maximum width is 190 pixels and maximum height is 60 pixels. PayPal crops images that are larger. PayPal places your logo image at the top of the cart review area. PayPal recommends that you store the image on a secure (HTTPS) server. Otherwise, web browsers display a message that checkout pages contain non-secure items. Character length and limitations: 127 single-byte alphanumeric characters.",
    ),
  'locale_code?': type('string')
    .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
    .narrow((data, ctx) => [...data].length <= 5 || ctx.mustBe('at most 5 characters'))
    .describe(
      'The locale of pages that the PayPal payment experience displays. A valid value is `AU`, `AT`, `BE`, `BR`, `CA`, `CH`, `CN`, `DE`, `ES`, `GB`, `FR`, `IT`, `NL`, `PL`, `PT`, `RU`, or `US`. A 5-character code is also valid for languages in these countries: `da_DK`, `he_IL`, `id_ID`, `ja_JP`, `no_NO`, `pt_BR`, `ru_RU`, `sv_SE`, `th_TH`, `zh_CN`, `zh_HK`, or `zh_TW`.',
    ),
}).describe('The style and presentation parameters.')

export type Presentation = typeof PresentationSchema.infer

export const WebProfileSchema = type({
  'id?': type('string')
    .narrow((data, ctx) => [...data].length === 22 || ctx.mustBe('exactly 22 characters'))
    .describe('The ID of the web experience profile.'),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe(
      'The web experience profile name. Must be unique for a set of profiles for a merchant.',
    ),
  'temporary?': type('boolean').describe(
    'Indicates whether the profile persists for three hours or permanently. To persist the profile permanently, set to `false`. To persist the profile for three hours, set to `true`.',
  ),
  'flow_config?': FlowConfigSchema,
  'input_fields?': InputFieldsSchema,
  'presentation?': PresentationSchema,
}).describe('A payment web experience profile.')

export type WebProfile = typeof WebProfileSchema.infer

export const WebProfileListSchema = type(type(WebProfileSchema).array())
  .and(type('1 <= unknown[] <= 20'))
  .describe('An array of web profiles.')

export type WebProfileList = typeof WebProfileListSchema.infer

export const PaypalRequestIdParamsSchema = type('string')
export const IdParamsSchema = type('string')

export const Oauth2SecurityScheme = {
  type: 'oauth2',
  description: 'Oauth 2.0 authentication',
  flows: {
    clientCredentials: {
      tokenUrl: '/v1/oauth2/token',
      scopes: {
        'https://uri.paypal.com/services/payments/payment':
          'New special privileged scope available for payment and manage payment experience profiles. Available to internal clients only.',
        'https://uri.paypal.com/services/payments/realtimepayment':
          'Permission to do any real-time payment and manage-payment experience profiles with support for sale, authorize, and order intents.',
      },
    },
  },
}

export const WebProfileRequestBody = {
  content: { 'application/json': { schema: WebProfileSchema } },
}

export const getV1PaymentExperienceWebProfilesHandler = defineHandler({
  response: { '~standard': WebProfileListSchema['~standard'] },
})

export const postV1PaymentExperienceWebProfilesHandler = defineHandler({
  header: { '~standard': type({ 'paypal-request-id': 'string' })['~standard'] },
  json: { '~standard': WebProfileSchema['~standard'] },
  response: { '~standard': WebProfileSchema['~standard'] },
})

export const getV1PaymentExperienceWebProfilesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': WebProfileSchema['~standard'] },
})

export const putV1PaymentExperienceWebProfilesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': WebProfileSchema['~standard'] },
})

export const deleteV1PaymentExperienceWebProfilesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const patchV1PaymentExperienceWebProfilesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': PatchRequestSchema['~standard'] },
})
