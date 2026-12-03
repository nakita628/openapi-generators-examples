import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const ErrorParameterSchema = z.object({
  name: z.string().meta({ description: 'The object of the error.' }).exactOptional(),
  value: z.string().meta({ description: 'The value of the object.' }).exactOptional(),
})

export type ErrorParameter = z.infer<typeof ErrorParameterSchema>

export const ErrorSchema = z
  .object({
    category: z.string().meta({ description: 'Identifies the type of erro.' }).exactOptional(),
    domain: z
      .string()
      .meta({
        description:
          'Name for the primary system where the error occurred. This is relevant for application errors.',
      })
      .exactOptional(),
    errorId: z
      .int32()
      .meta({ description: 'A unique number to identify the error.' })
      .exactOptional(),
    inputRefIds: z
      .array(z.string())
      .meta({ description: 'An array of request elements most closely associated to the error.' })
      .exactOptional(),
    longMessage: z
      .string()
      .meta({ description: 'A more detailed explanation of the error.' })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description:
          "Information on how to correct the problem, in the end user's terms and language where applicable.",
      })
      .exactOptional(),
    outputRefIds: z
      .array(z.string())
      .meta({ description: 'An array of request elements most closely associated to the error.' })
      .exactOptional(),
    parameters: z
      .array(ErrorParameterSchema)
      .meta({
        description:
          'An array of name/value pairs that describe details the error condition. These are useful when multiple errors are returned.',
      })
      .exactOptional(),
    subdomain: z
      .string()
      .meta({
        description:
          'Further helps indicate which subsystem the error is coming from. System subcategories include: Initialization, Serialization, Security, Monitoring, Rate Limiting, etc.',
      })
      .exactOptional(),
  })
  .meta({ description: 'This type defines the fields that can be returned in an error.' })

export type Error = z.infer<typeof ErrorSchema>

export const RateSchema = z
  .object({
    limit: z
      .int32()
      .meta({
        description:
          'The maximum number of requests that can be made to this resource during a set time period. The length of time to which the limit is applied is defined by the associated <b>timeWindow</b> value.  <br><br>This value is often referred to as the "call quota" for the resource.',
      })
      .exactOptional(),
    remaining: z
      .int32()
      .meta({
        description:
          'The remaining number of requests that can be made to this resource before the associated time window resets.',
      })
      .exactOptional(),
    reset: z
      .string()
      .meta({
        description:
          'The data and time the time window and accumulated calls for this resource reset.  <br><br>When the <b>reset</b> time is reached, the <b>remaining</b> value is reset to the value of <b>limit</b>, and this <b>reset</b> value is reset to the current time plus the number of seconds defined by the <b>timeWindow</b> value. <br><br>The time stamp is formatted as an <a href="http://www.iso.org/iso/home/standards/iso8601.htm " target="_blank">ISO 8601</a> string, which is based on the 24-hour Universal Coordinated Time (UTC) clock. <br><br><b>Format:</b> <code>[YYYY]-[MM]-[DD]T[hh]:[mm]:[ss].[sss]Z</code> <br><b>Example:</b> <code>2018-08-04T07:09:00.000Z</code>',
      })
      .exactOptional(),
    timeWindow: z
      .int32()
      .meta({
        description:
          'A period of time, expressed in seconds. The call quota for a resource is applied to the period of time defined by the value of this field.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'This complex type defines a "rate" as the quota of calls that can be made to a resource per time window, the remaining number of calls before the threshold is met, the amount of time until the time window resets, and the length of the time window (in seconds).',
  })

export type Rate = z.infer<typeof RateSchema>

export const ResourceSchema = z
  .object({
    name: z
      .string()
      .meta({
        description:
          'The name of the resource (an API or an API method) to which the rate-limit data applies.',
      })
      .exactOptional(),
    rates: z
      .array(RateSchema)
      .meta({
        description:
          'A list of rate-limit data, where each list element represents the rate-limit data for a specific resource.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'This complex type defines the resource (API method) and the current rate-limit data for that resource.',
  })

export type Resource = z.infer<typeof ResourceSchema>

export const RateLimitSchema = z
  .object({
    apiContext: z
      .string()
      .meta({
        description:
          'The context of the API for which rate-limit data is returned. For example <code>buy</code>, <code>sell</code>, <code>commerce</code>, <code>developer</code> or <code>tradingapi</code>.',
      })
      .exactOptional(),
    apiName: z
      .string()
      .meta({
        description:
          'The name of the API for which rate-limit data is returned. For example <code>browse</code> for the Buy API, <code>inventory</code> for the Sell API, <code>taxonomy</code> for the Commerce API, or <code>tradingapi</code> for Trading API.',
      })
      .exactOptional(),
    apiVersion: z
      .string()
      .meta({
        description:
          'The version of the API for which rate-limit data is returned. For example <code>v1</code> or <code>v2</code>.',
      })
      .exactOptional(),
    resources: z
      .array(ResourceSchema)
      .meta({
        description:
          'A list of the methods for which rate-limit data is returned. For example <code>item</code> for the Feed API, <code>getOrder</code> for the Fulfillment API, <code>getProduct</code> for the Catalog API, <code>AddItems</code> for the Trading API.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'This complex types defines the resource (such as an API method) for which the rate-limit data is returned.  <br><br>A method is included in an API, and an API is part of an API context for the API version specified.',
  })

export type RateLimit = z.infer<typeof RateLimitSchema>

export const RateLimitsResponseSchema = z
  .object({
    rateLimits: z
      .array(RateLimitSchema)
      .meta({
        description:
          'The rate-limit data for the specified APIs. The rate-limit data is returned for all the methods in the specified APIs and data pertains to the current time window.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'This complex type defines a list of rate-limit data as it pertains to a method within the specified version of an API.',
  })

export type RateLimitsResponse = z.infer<typeof RateLimitsResponseSchema>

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
  query: z.object({
    api_context: z.string().exactOptional(),
    api_name: z.string().exactOptional(),
  }),
  response: RateLimitsResponseSchema,
})

export const getUserRateLimitIndexHandler = defineHandler({
  query: z.object({
    api_context: z.string().exactOptional(),
    api_name: z.string().exactOptional(),
  }),
  response: RateLimitsResponseSchema,
})
