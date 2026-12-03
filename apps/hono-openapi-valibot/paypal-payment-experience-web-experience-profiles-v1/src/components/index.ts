import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const ErrorDetails2Schema = v.pipe(
  v.pipe(
    v.object({
      field: v.pipe(v.string(), v.description('The name of the field that caused the error.')),
      issue: v.pipe(v.string(), v.description('The reason for the error.')),
    }),
    v.description('The error details. Required for client-side `4XX` errors.'),
  ),
  v.metadata({ ref: 'error_details-2' }),
)

export type ErrorDetails2 = v.InferOutput<typeof ErrorDetails2Schema>

export const ErrorDetailsListSchema = v.pipe(
  v.pipe(
    v.array(ErrorDetails2Schema),
    v.description('An array of additional details for the error.'),
    v.metadata({ readOnly: true }),
  ),
  v.metadata({ ref: 'error_details_list' }),
)

export type ErrorDetailsList = v.InferOutput<typeof ErrorDetailsListSchema>

export const ErrorSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.pipe(
        v.string(),
        v.description('The human-readable, unique name of the error.'),
        v.metadata({ readOnly: true }),
      ),
      debug_id: v.optional(
        v.pipe(
          v.string(),
          v.description('The PayPal internal ID. Used for correlation purposes.'),
          v.metadata({ readOnly: true }),
        ),
      ),
      message: v.pipe(
        v.string(),
        v.description('The message that describes the error.'),
        v.metadata({ readOnly: true }),
      ),
      information_link: v.pipe(
        v.string(),
        v.description('The URI to detailed information related to this error for the developer.'),
        v.metadata({ readOnly: true }),
      ),
      details: v.optional(ErrorDetailsListSchema),
    }),
    v.description('The error information.'),
  ),
  v.metadata({ ref: 'error' }),
)

export type Error = v.InferOutput<typeof ErrorSchema>

export const ErrorLocationSchema = v.pipe(
  v.pipe(
    v.optional(v.picklist(['body', 'path', 'query']), 'body'),
    v.description(
      'The location of the field that caused the error. Value is `body`, `path`, or `query`.',
    ),
  ),
  v.metadata({ ref: 'error_location' }),
)

export type ErrorLocation = v.InferOutput<typeof ErrorLocationSchema>

export const ErrorDetailsSchema = v.pipe(
  v.pipe(
    v.object({
      field: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "The field that caused the error. If this field is in the body, set this value to the field's JSON pointer value. Required for client-side errors.",
          ),
        ),
      ),
      value: v.optional(
        v.pipe(v.string(), v.description('The value of the field that caused the error.')),
      ),
      location: v.optional(ErrorLocationSchema),
      issue: v.pipe(
        v.string(),
        v.description('The unique, fine-grained application-level error code.'),
      ),
      description: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The human-readable description for an issue. The description can change over the lifetime of an API, so clients must not depend on this value.',
          ),
        ),
      ),
    }),
    v.description('The error details. Required for client-side `4XX` errors.'),
  ),
  v.metadata({ ref: 'error_details' }),
)

export type ErrorDetails = v.InferOutput<typeof ErrorDetailsSchema>

export const ErrorLinkDescriptionSchema = v.pipe(
  v.pipe(
    v.object({
      href: v.pipe(
        v.pipe(v.string(), v.regex(/^.*$/), v.minCodePoints(0), v.maxCodePoints(20000)),
        v.description(
          'The complete target URL. To make the related call, combine the method with this [URI Template-formatted](https://tools.ietf.org/html/rfc6570) link. For pre-processing, include the `$`, `(`, and `)` characters. The `href` is the key HATEOAS component that links a completed call with a subsequent call.',
        ),
      ),
      rel: v.pipe(
        v.pipe(v.string(), v.regex(/^.*$/), v.minCodePoints(0), v.maxCodePoints(100)),
        v.description(
          'The [link relation type](https://tools.ietf.org/html/rfc5988#section-4), which serves as an ID for a link that unambiguously describes the semantics of the link. See [Link Relations](https://www.iana.org/assignments/link-relations/link-relations.xhtml).',
        ),
      ),
      method: v.optional(
        v.pipe(
          v.picklist(['GET', 'POST', 'PUT', 'DELETE', 'PATCH']),
          v.description('The HTTP method required to make the related call.'),
        ),
      ),
    }),
    v.description(
      'The request-related [HATEOAS link](/api/rest/responses/#hateoas-links) information.',
    ),
  ),
  v.metadata({ ref: 'error_link_description' }),
)

export type ErrorLinkDescription = v.InferOutput<typeof ErrorLinkDescriptionSchema>

export const Error400Schema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.literal('INVALID_REQUEST'),
        message: v.literal(
          'Request is not well-formed, syntactically incorrect, or violates schema.',
        ),
        details: v.array(ErrorDetailsSchema),
        debug_id: v.pipe(
          v.string(),
          v.description('The PayPal internal ID. Used for correlation purposes.'),
        ),
        links: v.pipe(
          v.pipe(v.array(ErrorLinkDescriptionSchema), v.minLength(0), v.maxLength(10000)),
          v.description(
            'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
          ),
        ),
      }),
    ),
    v.description('Request is not well-formed, syntactically incorrect, or violates schema.'),
  ),
  v.metadata({ ref: 'error_400' }),
)

export type Error400 = v.InferOutput<typeof Error400Schema>

export const Error401Schema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.literal('AUTHENTICATION_FAILURE'),
        message: v.literal(
          'Authentication failed due to missing authorization header, or invalid authentication credentials.',
        ),
        details: v.array(ErrorDetailsSchema),
        debug_id: v.pipe(
          v.string(),
          v.description('The PayPal internal ID. Used for correlation purposes.'),
        ),
        links: v.pipe(
          v.pipe(v.array(ErrorLinkDescriptionSchema), v.minLength(0), v.maxLength(10000)),
          v.description(
            'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
          ),
        ),
      }),
    ),
    v.description(
      'Authentication failed due to missing Authorization header, or invalid authentication credentials.',
    ),
  ),
  v.metadata({ ref: 'error_401' }),
)

export type Error401 = v.InferOutput<typeof Error401Schema>

export const Error403Schema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.literal('NOT_AUTHORIZED'),
        message: v.literal('Authorization failed due to insufficient permissions.'),
        details: v.array(ErrorDetailsSchema),
        debug_id: v.pipe(
          v.string(),
          v.description('The PayPal internal ID. Used for correlation purposes.'),
        ),
        links: v.pipe(
          v.pipe(v.array(ErrorLinkDescriptionSchema), v.minLength(0), v.maxLength(10000)),
          v.description(
            'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
          ),
        ),
      }),
    ),
    v.description(
      'The client is not authorized to access this resource, although it may have valid credentials. ',
    ),
  ),
  v.metadata({ ref: 'error_403' }),
)

export type Error403 = v.InferOutput<typeof Error403Schema>

export const Error404Schema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.literal('RESOURCE_NOT_FOUND'),
        message: v.literal('The specified resource does not exist.'),
        details: v.array(ErrorDetailsSchema),
        debug_id: v.pipe(
          v.string(),
          v.description('The PayPal internal ID. Used for correlation purposes.'),
        ),
        links: v.pipe(
          v.pipe(v.array(ErrorLinkDescriptionSchema), v.minLength(0), v.maxLength(10000)),
          v.description(
            'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
          ),
        ),
      }),
    ),
    v.description(
      'The server has not found anything matching the request URI. This either means that the URI is incorrect or the resource is not available.',
    ),
  ),
  v.metadata({ ref: 'error_404' }),
)

export type Error404 = v.InferOutput<typeof Error404Schema>

export const Error409Schema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.literal('RESOURCE_CONFLICT'),
        message: v.literal('The server has detected a conflict while processing this request.'),
        details: v.array(ErrorDetailsSchema),
        debug_id: v.pipe(
          v.string(),
          v.description('The PayPal internal ID. Used for correlation purposes.'),
        ),
        links: v.pipe(
          v.pipe(v.array(ErrorLinkDescriptionSchema), v.minLength(0), v.maxLength(10000)),
          v.description(
            'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
          ),
        ),
      }),
    ),
    v.description('The server has detected a conflict while processing this request.'),
  ),
  v.metadata({ ref: 'error_409' }),
)

export type Error409 = v.InferOutput<typeof Error409Schema>

export const Error415Schema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.literal('UNSUPPORTED_MEDIA_TYPE'),
        message: v.literal("The server does not support the request payload's media type."),
        details: v.array(ErrorDetailsSchema),
        debug_id: v.pipe(
          v.string(),
          v.description('The PayPal internal ID. Used for correlation purposes.'),
        ),
        links: v.pipe(
          v.pipe(v.array(ErrorLinkDescriptionSchema), v.minLength(0), v.maxLength(10000)),
          v.description(
            'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
          ),
        ),
      }),
    ),
    v.description("The server does not support the request payload's media type."),
  ),
  v.metadata({ ref: 'error_415' }),
)

export type Error415 = v.InferOutput<typeof Error415Schema>

export const Error422Schema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.literal('UNPROCESSABLE_ENTITY'),
        message: v.literal(
          'The requested action could not be performed, semantically incorrect, or failed business validation.',
        ),
        details: v.array(ErrorDetailsSchema),
        debug_id: v.pipe(
          v.string(),
          v.description('The PayPal internal ID. Used for correlation purposes.'),
        ),
        links: v.pipe(
          v.pipe(v.array(ErrorLinkDescriptionSchema), v.minLength(0), v.maxLength(10000)),
          v.description(
            'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
          ),
        ),
      }),
    ),
    v.description(
      'The requested action cannot be performed and may require interaction with APIs or processes outside of the current request. This is distinct from a 500 response in that there are no systemic problems limiting the API from performing the request.',
    ),
  ),
  v.metadata({ ref: 'error_422' }),
)

export type Error422 = v.InferOutput<typeof Error422Schema>

export const Error500Schema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.literal('INTERNAL_SERVER_ERROR'),
        message: v.literal('An internal server error occurred.'),
        debug_id: v.pipe(
          v.string(),
          v.description('The PayPal internal ID. Used for correlation purposes.'),
        ),
        links: v.pipe(
          v.pipe(v.array(ErrorLinkDescriptionSchema), v.minLength(0), v.maxLength(10000)),
          v.description(
            'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
          ),
        ),
      }),
    ),
    v.description(
      'This is either a system or application error, and generally indicates that although the client appeared to provide a correct request, something unexpected has gone wrong on the server.',
    ),
    v.metadata({
      examples: [
        {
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
      ],
    }),
  ),
  v.metadata({ ref: 'error_500' }),
)

export type Error500 = v.InferOutput<typeof Error500Schema>

export const Error503Schema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.literal('SERVICE_UNAVAILABLE'),
        message: v.literal('Service Unavailable.'),
        debug_id: v.pipe(
          v.string(),
          v.description('The PayPal internal ID. Used for correlation purposes.'),
        ),
        links: v.pipe(
          v.pipe(v.array(ErrorLinkDescriptionSchema), v.minLength(0), v.maxLength(10000)),
          v.description(
            'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
          ),
        ),
      }),
    ),
    v.description(
      'The server is temporarily unable to handle the request, for example, because of planned maintenance or downtime.',
    ),
    v.metadata({
      examples: [
        {
          name: 'SERVICE_UNAVAILABLE',
          message: 'Service Unavailable.',
          debug_id: '90957fca61718',
          information_link:
            'https://developer.paypal.com/docs/api/orders/v2/#error-SERVICE_UNAVAILABLE',
        },
      ],
    }),
  ),
  v.metadata({ ref: 'error_503' }),
)

export type Error503 = v.InferOutput<typeof Error503Schema>

export const ErrorDefaultSchema = v.pipe(
  v.pipe(
    v.union([
      Error400Schema,
      Error401Schema,
      Error403Schema,
      Error404Schema,
      Error409Schema,
      Error415Schema,
      Error422Schema,
      Error500Schema,
      Error503Schema,
    ]),
    v.description('The default error response.'),
  ),
  v.metadata({ ref: 'error_default' }),
)

export type ErrorDefault = v.InferOutput<typeof ErrorDefaultSchema>

export const FlowConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        landing_page_type: v.pipe(
          v.picklist(['login', 'billing']),
          v.description(
            'The type of landing page to display on the PayPal site for user checkout. To use the non-PayPal account landing page, set to `Billing`. To use the PayPal account login landing page, set to `Login`.',
          ),
        ),
        bank_txn_pending_url: v.pipe(
          v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(127)),
          v.description(
            'The merchant site URL to display after a bank transfer payment. In Germany, valid only for the Giropay payment method or bank transfer payment method.',
          ),
        ),
        user_action: v.pipe(
          v.literal('COMMIT'),
          v.description(
            'Presents either the **Continue** or **Pay Now** checkout flow to the customer.<br/><br/>Default is **Continue**, or `user_action=continue`. When you do not know the final payment amount, accept this default flow, which redirects the customer to the PayPal payment page with the **Continue** button. When the customer clicks **Continue**, the customer can change the payment amount.<br/><br/> When you know the final payment amount, set `user_action=commit` to choose the **Pay Now** flow, which redirects the customer to the PayPal payment page with the **Pay Now** button. When the customer clicks **Pay Now**, the payment is processed immediately.',
          ),
        ),
        return_uri_http_method: v.pipe(
          v.picklist(['GET', 'POST']),
          v.description(
            'The HTTP method to use to redirect the customer to a return URL. Value is `GET` or `POST`.',
          ),
        ),
      }),
    ),
    v.description('The flow configuration parameters.'),
  ),
  v.metadata({ ref: 'flow_config' }),
)

export type FlowConfig = v.InferOutput<typeof FlowConfigSchema>

export const InputFieldsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        no_shipping: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2)),
          v.description(
            "Indicates whether PayPal displays shipping address fields on the experience pages. Value is:<ul><li><code>0</code>. Displays the shipping address on the PayPal pages.</li><li><code>1</code>. Redacts shipping address fields from the PayPal pages. For digital goods, this field is required and must be <code>1</code>.</li><li><code>2</code>. Gets the shipping address from the customer's account profile.</li></ul>",
          ),
        ),
        address_override: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(1)),
          v.description(
            'Indicates whether to display the shipping address that is passed to this call rather than the one on file for this buyer on the PayPal experience pages. Value is:<ul><li><code>0</code>. Displays the shipping address on file.</li><li><code>1</code>. Displays the shipping address specified in this call. the customer cannot edit this shipping address.</li></ul>',
          ),
        ),
      }),
    ),
    v.description('The input field customization parameters.'),
  ),
  v.metadata({ ref: 'input_fields' }),
)

export type InputFields = v.InferOutput<typeof InputFieldsSchema>

export const PatchSchema = v.pipe(
  v.pipe(
    v.object({
      op: v.pipe(
        v.picklist(['add', 'remove', 'replace', 'move', 'copy', 'test']),
        v.description('The operation.'),
      ),
      path: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The <a href="https://tools.ietf.org/html/rfc6901">JSON Pointer</a> to the target document location at which to complete the operation.',
          ),
        ),
      ),
      value: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            'The value to apply. The <code>remove</code> operation does not require a value.',
          ),
        ),
      ),
      from: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The <a href="https://tools.ietf.org/html/rfc6901">JSON Pointer</a> to the target document location from which to move the value. Required for the <code>move</code> operation.',
          ),
        ),
      ),
    }),
    v.description('The JSON patch object to apply partial updates to resources.'),
  ),
  v.metadata({ ref: 'patch' }),
)

export type Patch = v.InferOutput<typeof PatchSchema>

export const PatchRequestSchema = v.pipe(
  v.pipe(
    v.array(PatchSchema),
    v.description('An array of JSON patch objects to apply partial updates to resources.'),
  ),
  v.metadata({ ref: 'patch_request' }),
)

export type PatchRequest = v.InferOutput<typeof PatchRequestSchema>

export const PresentationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        brand_name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(127)),
          v.description(
            'A label that overrides the business name in the PayPal account on the PayPal pages. Character length and limitations: 127 single-byte alphanumeric characters.',
          ),
        ),
        logo_image: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(127)),
          v.description(
            "A URL to the logo image. A valid media type is `.gif`, `.jpg`, or `.png`. The image's maximum width is 190 pixels and maximum height is 60 pixels. PayPal crops images that are larger. PayPal places your logo image at the top of the cart review area. PayPal recommends that you store the image on a secure (HTTPS) server. Otherwise, web browsers display a message that checkout pages contain non-secure items. Character length and limitations: 127 single-byte alphanumeric characters.",
          ),
        ),
        locale_code: v.pipe(
          v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(5)),
          v.description(
            'The locale of pages that the PayPal payment experience displays. A valid value is `AU`, `AT`, `BE`, `BR`, `CA`, `CH`, `CN`, `DE`, `ES`, `GB`, `FR`, `IT`, `NL`, `PL`, `PT`, `RU`, or `US`. A 5-character code is also valid for languages in these countries: `da_DK`, `he_IL`, `id_ID`, `ja_JP`, `no_NO`, `pt_BR`, `ru_RU`, `sv_SE`, `th_TH`, `zh_CN`, `zh_HK`, or `zh_TW`.',
          ),
        ),
      }),
    ),
    v.description('The style and presentation parameters.'),
  ),
  v.metadata({ ref: 'presentation' }),
)

export type Presentation = v.InferOutput<typeof PresentationSchema>

export const WebProfileSchema = v.pipe(
  v.pipe(
    v.object({
      id: v.optional(
        v.pipe(
          v.pipe(v.string(), v.codePoints(22)),
          v.description('The ID of the web experience profile.'),
          v.metadata({ readOnly: true }),
        ),
      ),
      name: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        v.description(
          'The web experience profile name. Must be unique for a set of profiles for a merchant.',
        ),
      ),
      temporary: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Indicates whether the profile persists for three hours or permanently. To persist the profile permanently, set to `false`. To persist the profile for three hours, set to `true`.',
          ),
        ),
      ),
      flow_config: v.optional(FlowConfigSchema),
      input_fields: v.optional(InputFieldsSchema),
      presentation: v.optional(PresentationSchema),
    }),
    v.description('A payment web experience profile.'),
  ),
  v.metadata({ ref: 'web_profile' }),
)

export type WebProfile = v.InferOutput<typeof WebProfileSchema>

export const WebProfileListSchema = v.pipe(
  v.pipe(
    v.pipe(v.array(WebProfileSchema), v.minLength(1), v.maxLength(20)),
    v.description('An array of web profiles.'),
  ),
  v.metadata({ ref: 'web_profile_list' }),
)

export type WebProfileList = v.InferOutput<typeof WebProfileListSchema>

export const PaypalRequestIdParamsSchema = resolver(v.string())
export const IdParamsSchema = resolver(v.string())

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
  content: { 'application/json': { schema: resolver(WebProfileSchema) } },
}
