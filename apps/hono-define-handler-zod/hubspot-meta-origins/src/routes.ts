import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const IpRangeSchema = z
  .object({
    cidr: z
      .string()
      .meta({ description: 'The CIDR notation representing the IP range.', examples: [null] }),
    description: z
      .string()
      .meta({ description: 'A description of the IP range.', examples: [null] }),
    direction: z
      .enum(['EGRESS', 'INGRESS'])
      .meta({
        description: 'The direction of the IP traffic, which can be INGRESS or EGRESS.',
        examples: [null],
      }),
    service: z
      .enum(['API', 'DNS', 'EMAIL', 'TEST_SERVICE', 'WEB_SCRAPING'])
      .meta({
        description:
          'The service associated with the IP range, such as EMAIL, API, DNS, or WEB_SCRAPING.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type IpRange = z.infer<typeof IpRangeSchema>

export const CollectionResponseIpRangeNoPagingSchema = z
  .object({
    results: z
      .array(IpRangeSchema)
      .meta({
        description:
          'An array of IpRange objects, each representing a specific IP range with associated metadata such as CIDR, direction, service, and description.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type CollectionResponseIpRangeNoPaging = z.infer<
  typeof CollectionResponseIpRangeNoPagingSchema
>

export const WebhookSubscriptionSchema = z
  .object({
    appId: z
      .int32()
      .meta({
        description:
          'The unique identifier of the application that owns the webhook subscription. It is an integer.',
        examples: [null],
      }),
    createdAt: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The timestamp when the webhook subscription was created, represented as an integer in int64 format.',
        examples: [null],
      }),
    createdByUserId: z
      .int32()
      .meta({
        description:
          'The unique identifier of the user who created the webhook subscription. It is an integer.',
        examples: [null],
      })
      .exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The unique identifier of the webhook subscription. It is an integer formatted as int64.',
        examples: [null],
      }),
    portalId: z
      .int32()
      .meta({
        description:
          'The unique identifier of the HubSpot portal associated with the webhook subscription. It is an integer.',
        examples: [null],
      }),
    updatedAt: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The timestamp when the webhook subscription was last updated, represented as an integer in int64 format.',
        examples: [null],
      }),
    webhookUrl: z
      .string()
      .meta({
        description: 'The URL to which the webhook events will be sent. It is a string.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type WebhookSubscription = z.infer<typeof WebhookSubscriptionSchema>

export const CollectionResponseWebhookSubscriptionNoPagingSchema = z
  .object({
    results: z
      .array(WebhookSubscriptionSchema)
      .meta({
        description:
          'An array of webhook subscriptions. Each item in the array is a WebhookSubscription object.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type CollectionResponseWebhookSubscriptionNoPaging = z.infer<
  typeof CollectionResponseWebhookSubscriptionNoPagingSchema
>

export const ErrorDetailSchema = z
  .object({
    code: z
      .string()
      .meta({ description: 'The status code associated with the error detail', examples: [null] })
      .exactOptional(),
    context: z
      .record(z.string(), z.array(z.string().meta({ examples: [null] })).meta({ examples: [null] }))
      .meta({
        description: 'Context about the error condition',
        examples: ['{missingScopes=[scope1, scope2]}'],
      })
      .exactOptional(),
    in: z
      .string()
      .meta({
        description: 'The name of the field or parameter in which the error was found.',
        examples: [null],
      })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description:
          'A human readable message describing the error along with remediation steps where appropriate',
        examples: [null],
      }),
    subCategory: z
      .string()
      .meta({
        description: 'A specific category that contains more specific detail about the error',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents detailed information about an error that occurred in the API. This component is used to provide additional context and specifics about errors, typically as part of an error response.',
    examples: [null],
  })

export type ErrorDetail = z.infer<typeof ErrorDetailSchema>

export const ErrorSchema = z
  .object({
    category: z.string().meta({ description: 'The error category', examples: [null] }),
    context: z
      .record(z.string(), z.array(z.string().meta({ examples: [null] })).meta({ examples: [null] }))
      .meta({
        description: 'Context about the error condition',
        examples: ['{invalidPropertyName=[propertyValue], missingScopes=[scope1, scope2]}'],
      })
      .exactOptional(),
    correlationId: z
      .uuid()
      .meta({
        description:
          'A unique identifier for the request. Include this value with any error reports or support tickets',
        examples: ['aeb5f871-7f07-4993-9211-075dc63e7cbf'],
      }),
    errors: z
      .array(ErrorDetailSchema)
      .meta({ description: 'further information about the error', examples: [null] })
      .exactOptional(),
    links: z
      .record(z.string(), z.string().meta({ examples: [null] }))
      .meta({
        description:
          'A map of link names to associated URIs containing documentation about the error or recommended remediation steps',
        examples: [null],
      })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description:
          'A human readable message describing the error along with remediation steps where appropriate',
        examples: ['An error occurred'],
      }),
    subCategory: z
      .string()
      .meta({
        description: 'A specific category that contains more specific detail about the error',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents an error response returned by the API when an operation fails. This component is used in various endpoints to provide detailed information about the error encountered.',
    examples: [
      {
        message: 'Invalid input (details will vary based on the error)',
        correlationId: 'aeb5f871-7f07-4993-9211-075dc63e7cbf',
        category: 'VALIDATION_ERROR',
        links: { 'knowledge-base': 'https://www.hubspot.com/products/service/knowledge-base' },
      },
    ],
  })

export type Error = z.infer<typeof ErrorSchema>

export const WebhookSubscriptionRequestSchema = z
  .object({
    webhookUrl: z
      .string()
      .meta({
        description:
          'The URL to which webhook events will be sent. This must be a valid URL in string format.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type WebhookSubscriptionRequest = z.infer<typeof WebhookSubscriptionRequestSchema>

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
  content: { '*/*': { schema: ErrorSchema, example: null } },
}

export const getMetaNetworkOrigins202609IpRangesHandler = defineHandler({
  query: z.object({
    direction: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['INGRESS', 'EGRESS']).meta({ examples: [null] })),
      )
      .meta({ examples: [null] })
      .exactOptional(),
    service: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z
            .enum(['EMAIL', 'API', 'DNS', 'WEB_SCRAPING', 'TEST_SERVICE'])
            .meta({ examples: [null] }),
        ),
      )
      .meta({ examples: [null] })
      .exactOptional(),
  }),
  response: CollectionResponseIpRangeNoPagingSchema,
})

export const getMetaNetworkOrigins202609IpRangesSimpleHandler = defineHandler({
  query: z.object({
    direction: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['INGRESS', 'EGRESS']).meta({ examples: [null] })),
      )
      .meta({ examples: [null] })
      .exactOptional(),
    service: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z
            .enum(['EMAIL', 'API', 'DNS', 'WEB_SCRAPING', 'TEST_SERVICE'])
            .meta({ examples: [null] }),
        ),
      )
      .meta({ examples: [null] })
      .exactOptional(),
  }),
})

export const getMetaNetworkOrigins202609IpRangesWebhookSubscriptionsAppIdHandler = defineHandler({
  param: z.object({
    appId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [null] }),
  }),
  response: CollectionResponseWebhookSubscriptionNoPagingSchema,
})

export const postMetaNetworkOrigins202609IpRangesWebhookSubscriptionsAppIdHandler = defineHandler({
  param: z.object({
    appId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [null] }),
  }),
  json: WebhookSubscriptionRequestSchema,
  response: WebhookSubscriptionSchema,
})

export const deleteMetaNetworkOrigins202609IpRangesWebhookSubscriptionsAppIdSubscriptionIdHandler =
  defineHandler({
    param: z.object({
      appId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .meta({ examples: [null] }),
      'subscription-id': z.coerce
        .bigint()
        .pipe(z.int64())
        .meta({ examples: [null] }),
    }),
  })

export const postMetaNetworkOrigins202609IpRangesWebhookSubscriptionsAppIdSubscriptionIdTestHandler =
  defineHandler({
    param: z.object({
      appId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .meta({ examples: [null] }),
      'subscription-id': z.coerce
        .bigint()
        .pipe(z.int64())
        .meta({ examples: [null] }),
    }),
  })
