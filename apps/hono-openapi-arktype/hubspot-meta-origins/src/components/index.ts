import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const IpRangeSchema = type({
  cidr: type('string').describe('The CIDR notation representing the IP range.'),
  description: type('string').describe('A description of the IP range.'),
  direction: type("'EGRESS' | 'INGRESS'").describe(
    'The direction of the IP traffic, which can be INGRESS or EGRESS.',
  ),
  service: type("'API' | 'DNS' | 'EMAIL' | 'TEST_SERVICE' | 'WEB_SCRAPING'").describe(
    'The service associated with the IP range, such as EMAIL, API, DNS, or WEB_SCRAPING.',
  ),
}).configure({ ref: 'IpRange' })

export type IpRange = typeof IpRangeSchema.infer

export const CollectionResponseIpRangeNoPagingSchema = type({
  results: type(IpRangeSchema)
    .array()
    .describe(
      'An array of IpRange objects, each representing a specific IP range with associated metadata such as CIDR, direction, service, and description.',
    ),
}).configure({ ref: 'CollectionResponseIpRangeNoPaging' })

export type CollectionResponseIpRangeNoPaging = typeof CollectionResponseIpRangeNoPagingSchema.infer

export const WebhookSubscriptionSchema = type({
  appId: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The unique identifier of the application that owns the webhook subscription. It is an integer.',
  ),
  createdAt: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The timestamp when the webhook subscription was created, represented as an integer in int64 format.',
    ),
  'createdByUserId?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The unique identifier of the user who created the webhook subscription. It is an integer.',
  ),
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The unique identifier of the webhook subscription. It is an integer formatted as int64.',
    ),
  portalId: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The unique identifier of the HubSpot portal associated with the webhook subscription. It is an integer.',
  ),
  updatedAt: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The timestamp when the webhook subscription was last updated, represented as an integer in int64 format.',
    ),
  webhookUrl: type('string').describe(
    'The URL to which the webhook events will be sent. It is a string.',
  ),
}).configure({ ref: 'WebhookSubscription' })

export type WebhookSubscription = typeof WebhookSubscriptionSchema.infer

export const CollectionResponseWebhookSubscriptionNoPagingSchema = type({
  results: type(WebhookSubscriptionSchema)
    .array()
    .describe(
      'An array of webhook subscriptions. Each item in the array is a WebhookSubscription object.',
    ),
}).configure({ ref: 'CollectionResponseWebhookSubscriptionNoPaging' })

export type CollectionResponseWebhookSubscriptionNoPaging =
  typeof CollectionResponseWebhookSubscriptionNoPagingSchema.infer

export const ErrorDetailSchema = type({
  'code?': type('string').describe('The status code associated with the error detail'),
  'context?': type({ '[string]': 'string[]' }).describe('Context about the error condition'),
  'in?': type('string').describe(
    'The name of the field or parameter in which the error was found.',
  ),
  message: type('string').describe(
    'A human readable message describing the error along with remediation steps where appropriate',
  ),
  'subCategory?': type('string').describe(
    'A specific category that contains more specific detail about the error',
  ),
})
  .describe(
    'Represents detailed information about an error that occurred in the API. This component is used to provide additional context and specifics about errors, typically as part of an error response.',
  )
  .configure({ ref: 'ErrorDetail' })

export type ErrorDetail = typeof ErrorDetailSchema.infer

export const ErrorSchema = type({
  category: type('string').describe('The error category'),
  'context?': type({ '[string]': 'string[]' }).describe('Context about the error condition'),
  correlationId: type('string.uuid').describe(
    'A unique identifier for the request. Include this value with any error reports or support tickets',
  ),
  'errors?': type(ErrorDetailSchema).array().describe('further information about the error'),
  'links?': type({ '[string]': 'string' }).describe(
    'A map of link names to associated URIs containing documentation about the error or recommended remediation steps',
  ),
  message: type('string').describe(
    'A human readable message describing the error along with remediation steps where appropriate',
  ),
  'subCategory?': type('string').describe(
    'A specific category that contains more specific detail about the error',
  ),
})
  .describe(
    'Represents an error response returned by the API when an operation fails. This component is used in various endpoints to provide detailed information about the error encountered.',
  )
  .configure({ ref: 'Error' })

export type Error = typeof ErrorSchema.infer

export const WebhookSubscriptionRequestSchema = type({
  webhookUrl: type('string').describe(
    'The URL to which webhook events will be sent. This must be a valid URL in string format.',
  ),
}).configure({ ref: 'WebhookSubscriptionRequest' })

export type WebhookSubscriptionRequest = typeof WebhookSubscriptionRequestSchema.infer

export const DeveloperHapikeySecurityScheme = { type: 'apiKey', name: 'hapikey', in: 'query' }
export const Oauth2SecurityScheme = {
  type: 'oauth2',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://app.hubspot.com/oauth/authorize',
      tokenUrl: 'https://api.hubapi.com/oauth/v1/token',
      scopes: { 'origins.ip_ranges.webhook.read': '', 'origins.ip_ranges.webhook.write': '' },
    },
  },
  'x-hubspot-app-availability': {
    'origins.ip_ranges.webhook.read': { portal: ['private'], developer: false },
    'origins.ip_ranges.webhook.write': { portal: ['private'], developer: false },
  },
}

export const ErrorResponse = {
  description: 'An error occurred.',
  content: { '*/*': { schema: resolver(ErrorSchema), example: null } },
}
