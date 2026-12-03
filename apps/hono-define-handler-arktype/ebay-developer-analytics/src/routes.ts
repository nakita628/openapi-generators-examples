import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const ErrorParameterSchema = type({
  'name?': type('string').describe('The object of the error.'),
  'value?': type('string').describe('The value of the object.'),
})

export type ErrorParameter = typeof ErrorParameterSchema.infer

export const ErrorSchema = type({
  'category?': type('string').describe('Identifies the type of erro.'),
  'domain?': type('string').describe(
    'Name for the primary system where the error occurred. This is relevant for application errors.',
  ),
  'errorId?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'A unique number to identify the error.',
  ),
  'inputRefIds?': type('string[]').describe(
    'An array of request elements most closely associated to the error.',
  ),
  'longMessage?': type('string').describe('A more detailed explanation of the error.'),
  'message?': type('string').describe(
    "Information on how to correct the problem, in the end user's terms and language where applicable.",
  ),
  'outputRefIds?': type('string[]').describe(
    'An array of request elements most closely associated to the error.',
  ),
  'parameters?': type(ErrorParameterSchema)
    .array()
    .describe(
      'An array of name/value pairs that describe details the error condition. These are useful when multiple errors are returned.',
    ),
  'subdomain?': type('string').describe(
    'Further helps indicate which subsystem the error is coming from. System subcategories include: Initialization, Serialization, Security, Monitoring, Rate Limiting, etc.',
  ),
}).describe('This type defines the fields that can be returned in an error.')

export type Error = typeof ErrorSchema.infer

export const RateSchema = type({
  'limit?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of requests that can be made to this resource during a set time period. The length of time to which the limit is applied is defined by the associated <b>timeWindow</b> value.  <br><br>This value is often referred to as the "call quota" for the resource.',
  ),
  'remaining?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The remaining number of requests that can be made to this resource before the associated time window resets.',
  ),
  'reset?': type('string').describe(
    'The data and time the time window and accumulated calls for this resource reset.  <br><br>When the <b>reset</b> time is reached, the <b>remaining</b> value is reset to the value of <b>limit</b>, and this <b>reset</b> value is reset to the current time plus the number of seconds defined by the <b>timeWindow</b> value. <br><br>The time stamp is formatted as an <a href="http://www.iso.org/iso/home/standards/iso8601.htm " target="_blank">ISO 8601</a> string, which is based on the 24-hour Universal Coordinated Time (UTC) clock. <br><br><b>Format:</b> <code>[YYYY]-[MM]-[DD]T[hh]:[mm]:[ss].[sss]Z</code> <br><b>Example:</b> <code>2018-08-04T07:09:00.000Z</code>',
  ),
  'timeWindow?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'A period of time, expressed in seconds. The call quota for a resource is applied to the period of time defined by the value of this field.',
  ),
}).describe(
  'This complex type defines a "rate" as the quota of calls that can be made to a resource per time window, the remaining number of calls before the threshold is met, the amount of time until the time window resets, and the length of the time window (in seconds).',
)

export type Rate = typeof RateSchema.infer

export const ResourceSchema = type({
  'name?': type('string').describe(
    'The name of the resource (an API or an API method) to which the rate-limit data applies.',
  ),
  'rates?': type(RateSchema)
    .array()
    .describe(
      'A list of rate-limit data, where each list element represents the rate-limit data for a specific resource.',
    ),
}).describe(
  'This complex type defines the resource (API method) and the current rate-limit data for that resource.',
)

export type Resource = typeof ResourceSchema.infer

export const RateLimitSchema = type({
  'apiContext?': type('string').describe(
    'The context of the API for which rate-limit data is returned. For example <code>buy</code>, <code>sell</code>, <code>commerce</code>, <code>developer</code> or <code>tradingapi</code>.',
  ),
  'apiName?': type('string').describe(
    'The name of the API for which rate-limit data is returned. For example <code>browse</code> for the Buy API, <code>inventory</code> for the Sell API, <code>taxonomy</code> for the Commerce API, or <code>tradingapi</code> for Trading API.',
  ),
  'apiVersion?': type('string').describe(
    'The version of the API for which rate-limit data is returned. For example <code>v1</code> or <code>v2</code>.',
  ),
  'resources?': type(ResourceSchema)
    .array()
    .describe(
      'A list of the methods for which rate-limit data is returned. For example <code>item</code> for the Feed API, <code>getOrder</code> for the Fulfillment API, <code>getProduct</code> for the Catalog API, <code>AddItems</code> for the Trading API.',
    ),
}).describe(
  'This complex types defines the resource (such as an API method) for which the rate-limit data is returned.  <br><br>A method is included in an API, and an API is part of an API context for the API version specified.',
)

export type RateLimit = typeof RateLimitSchema.infer

export const RateLimitsResponseSchema = type({
  'rateLimits?': type(RateLimitSchema)
    .array()
    .describe(
      'The rate-limit data for the specified APIs. The rate-limit data is returned for all the methods in the specified APIs and data pertains to the current time window.',
    ),
}).describe(
  'This complex type defines a list of rate-limit data as it pertains to a method within the specified version of an API.',
)

export type RateLimitsResponse = typeof RateLimitsResponseSchema.infer

export const ApiAuthSecurityScheme = {
  description:
    'The security definitions for this API. Please check individual operations for applicable scopes.',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://auth.ebay.com/oauth2/authorize',
      scopes: {
        'https://api.ebay.com/oauth/api_scope/commerce.catalog.readonly':
          ' This scope would allow signed in user to read catalog data.',
        'https://api.ebay.com/oauth/api_scope/sell.inventory':
          'View and manage your inventory and offers',
        'https://api.ebay.com/oauth/api_scope/sell.inventory.readonly':
          'View your inventory and offers',
        'https://api.ebay.com/oauth/api_scope/sell.marketing':
          'View and manage your eBay marketing activities, such as ad campaigns and listing promotions',
        'https://api.ebay.com/oauth/api_scope/sell.marketing.readonly':
          'View your eBay marketing activities, such as ad campaigns and listing promotions',
        'https://api.ebay.com/oauth/api_scope/sell.marketplace.insights.readonly':
          ' This scope would allow signed in users read only access to marketplace insights.',
      },
      tokenUrl: 'https://api.ebay.com/identity/v1/oauth2/token',
    },
    clientCredentials: {
      scopes: { 'https://api.ebay.com/oauth/api_scope': 'View public data from eBay' },
      tokenUrl: 'https://api.ebay.com/identity/v1/oauth2/token',
    },
  },
  type: 'oauth2',
}

export const getRateLimitIndexHandler = defineHandler({
  query: { '~standard': type({ 'api_context?': 'string', 'api_name?': 'string' })['~standard'] },
  response: { '~standard': RateLimitsResponseSchema['~standard'] },
})

export const getUserRateLimitIndexHandler = defineHandler({
  query: { '~standard': type({ 'api_context?': 'string', 'api_name?': 'string' })['~standard'] },
  response: { '~standard': RateLimitsResponseSchema['~standard'] },
})
