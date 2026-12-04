import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const IpRangeSchema = v.pipe(
  v.object({
    cidr: v.pipe(
      v.string(),
      v.description('The CIDR notation representing the IP range.'),
      v.metadata({ examples: [null] }),
    ),
    description: v.pipe(
      v.string(),
      v.description('A description of the IP range.'),
      v.metadata({ examples: [null] }),
    ),
    direction: v.pipe(
      v.picklist(['EGRESS', 'INGRESS']),
      v.description('The direction of the IP traffic, which can be INGRESS or EGRESS.'),
      v.metadata({ examples: [null] }),
    ),
    service: v.pipe(
      v.picklist(['API', 'DNS', 'EMAIL', 'TEST_SERVICE', 'WEB_SCRAPING']),
      v.description(
        'The service associated with the IP range, such as EMAIL, API, DNS, or WEB_SCRAPING.',
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type IpRange = v.InferOutput<typeof IpRangeSchema>

export const CollectionResponseIpRangeNoPagingSchema = v.pipe(
  v.object({
    results: v.pipe(
      v.array(IpRangeSchema),
      v.description(
        'An array of IpRange objects, each representing a specific IP range with associated metadata such as CIDR, direction, service, and description.',
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type CollectionResponseIpRangeNoPaging = v.InferOutput<
  typeof CollectionResponseIpRangeNoPagingSchema
>

export const WebhookSubscriptionSchema = v.pipe(
  v.object({
    appId: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        'The unique identifier of the application that owns the webhook subscription. It is an integer.',
      ),
      v.metadata({ examples: [null] }),
    ),
    createdAt: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'The timestamp when the webhook subscription was created, represented as an integer in int64 format.',
      ),
      v.metadata({ examples: [null] }),
    ),
    createdByUserId: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The unique identifier of the user who created the webhook subscription. It is an integer.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'The unique identifier of the webhook subscription. It is an integer formatted as int64.',
      ),
      v.metadata({ examples: [null] }),
    ),
    portalId: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        'The unique identifier of the HubSpot portal associated with the webhook subscription. It is an integer.',
      ),
      v.metadata({ examples: [null] }),
    ),
    updatedAt: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'The timestamp when the webhook subscription was last updated, represented as an integer in int64 format.',
      ),
      v.metadata({ examples: [null] }),
    ),
    webhookUrl: v.pipe(
      v.string(),
      v.description('The URL to which the webhook events will be sent. It is a string.'),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type WebhookSubscription = v.InferOutput<typeof WebhookSubscriptionSchema>

export const CollectionResponseWebhookSubscriptionNoPagingSchema = v.pipe(
  v.object({
    results: v.pipe(
      v.array(WebhookSubscriptionSchema),
      v.description(
        'An array of webhook subscriptions. Each item in the array is a WebhookSubscription object.',
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type CollectionResponseWebhookSubscriptionNoPaging = v.InferOutput<
  typeof CollectionResponseWebhookSubscriptionNoPagingSchema
>

export const ErrorDetailSchema = v.pipe(
  v.object({
    code: v.optional(
      v.pipe(
        v.string(),
        v.description('The status code associated with the error detail'),
        v.metadata({ examples: [null] }),
      ),
    ),
    context: v.optional(
      v.pipe(
        v.record(
          v.string(),
          v.pipe(
            v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
            v.metadata({ examples: [null] }),
          ),
        ),
        v.description('Context about the error condition'),
        v.metadata({ examples: ['{missingScopes=[scope1, scope2]}'] }),
      ),
    ),
    in: v.optional(
      v.pipe(
        v.string(),
        v.description('The name of the field or parameter in which the error was found.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    message: v.pipe(
      v.string(),
      v.description(
        'A human readable message describing the error along with remediation steps where appropriate',
      ),
      v.metadata({ examples: [null] }),
    ),
    subCategory: v.optional(
      v.pipe(
        v.string(),
        v.description('A specific category that contains more specific detail about the error'),
        v.metadata({ examples: [null] }),
      ),
    ),
  }),
  v.description(
    'Represents detailed information about an error that occurred in the API. This component is used to provide additional context and specifics about errors, typically as part of an error response.',
  ),
  v.metadata({ examples: [null] }),
)

export type ErrorDetail = v.InferOutput<typeof ErrorDetailSchema>

export const ErrorSchema = v.pipe(
  v.object({
    category: v.pipe(
      v.string(),
      v.description('The error category'),
      v.metadata({ examples: [null] }),
    ),
    context: v.optional(
      v.pipe(
        v.record(
          v.string(),
          v.pipe(
            v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
            v.metadata({ examples: [null] }),
          ),
        ),
        v.description('Context about the error condition'),
        v.metadata({
          examples: ['{invalidPropertyName=[propertyValue], missingScopes=[scope1, scope2]}'],
        }),
      ),
    ),
    correlationId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        'A unique identifier for the request. Include this value with any error reports or support tickets',
      ),
      v.metadata({ examples: ['aeb5f871-7f07-4993-9211-075dc63e7cbf'] }),
    ),
    errors: v.optional(
      v.pipe(
        v.array(ErrorDetailSchema),
        v.description('further information about the error'),
        v.metadata({ examples: [null] }),
      ),
    ),
    links: v.optional(
      v.pipe(
        v.record(v.string(), v.pipe(v.string(), v.metadata({ examples: [null] }))),
        v.description(
          'A map of link names to associated URIs containing documentation about the error or recommended remediation steps',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    message: v.pipe(
      v.string(),
      v.description(
        'A human readable message describing the error along with remediation steps where appropriate',
      ),
      v.metadata({ examples: ['An error occurred'] }),
    ),
    subCategory: v.optional(
      v.pipe(
        v.string(),
        v.description('A specific category that contains more specific detail about the error'),
        v.metadata({ examples: [null] }),
      ),
    ),
  }),
  v.description(
    'Represents an error response returned by the API when an operation fails. This component is used in various endpoints to provide detailed information about the error encountered.',
  ),
  v.metadata({
    examples: [
      {
        message: 'Invalid input (details will vary based on the error)',
        correlationId: 'aeb5f871-7f07-4993-9211-075dc63e7cbf',
        category: 'VALIDATION_ERROR',
        links: { 'knowledge-base': 'https://www.hubspot.com/products/service/knowledge-base' },
      },
    ],
  }),
)

export type Error = v.InferOutput<typeof ErrorSchema>

export const WebhookSubscriptionRequestSchema = v.pipe(
  v.object({
    webhookUrl: v.pipe(
      v.string(),
      v.description(
        'The URL to which webhook events will be sent. This must be a valid URL in string format.',
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type WebhookSubscriptionRequest = v.InferOutput<typeof WebhookSubscriptionRequestSchema>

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
  query: v.partial(
    v.object({
      direction: v.pipe(
        v.pipe(
          v.unknown(),
          v.metadata({
            type: 'array',
            items: { type: 'string', enum: ['INGRESS', 'EGRESS'], examples: [null] },
            examples: [null],
          }),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.pipe(v.picklist(['INGRESS', 'EGRESS']), v.metadata({ examples: [null] }))),
        ),
        v.metadata({ examples: [null] }),
      ),
      service: v.pipe(
        v.pipe(
          v.unknown(),
          v.metadata({
            type: 'array',
            items: {
              type: 'string',
              enum: ['EMAIL', 'API', 'DNS', 'WEB_SCRAPING', 'TEST_SERVICE'],
              examples: [null],
            },
            examples: [null],
          }),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.picklist(['EMAIL', 'API', 'DNS', 'WEB_SCRAPING', 'TEST_SERVICE']),
              v.metadata({ examples: [null] }),
            ),
          ),
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
  ),
  response: CollectionResponseIpRangeNoPagingSchema,
})

export const getMetaNetworkOrigins202609IpRangesSimpleHandler = defineHandler({
  query: v.partial(
    v.object({
      direction: v.pipe(
        v.pipe(
          v.unknown(),
          v.metadata({
            type: 'array',
            items: { type: 'string', enum: ['INGRESS', 'EGRESS'], examples: [null] },
            examples: [null],
          }),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.pipe(v.picklist(['INGRESS', 'EGRESS']), v.metadata({ examples: [null] }))),
        ),
        v.metadata({ examples: [null] }),
      ),
      service: v.pipe(
        v.pipe(
          v.unknown(),
          v.metadata({
            type: 'array',
            items: {
              type: 'string',
              enum: ['EMAIL', 'API', 'DNS', 'WEB_SCRAPING', 'TEST_SERVICE'],
              examples: [null],
            },
            examples: [null],
          }),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.picklist(['EMAIL', 'API', 'DNS', 'WEB_SCRAPING', 'TEST_SERVICE']),
              v.metadata({ examples: [null] }),
            ),
          ),
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
  ),
})

export const getMetaNetworkOrigins202609IpRangesWebhookSubscriptionsAppIdHandler = defineHandler({
  param: v.object({
    appId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({
          type: 'integer',
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          examples: [null],
        }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  response: CollectionResponseWebhookSubscriptionNoPagingSchema,
})

export const postMetaNetworkOrigins202609IpRangesWebhookSubscriptionsAppIdHandler = defineHandler({
  param: v.object({
    appId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({
          type: 'integer',
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          examples: [null],
        }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  json: WebhookSubscriptionRequestSchema,
  response: WebhookSubscriptionSchema,
})

export const deleteMetaNetworkOrigins202609IpRangesWebhookSubscriptionsAppIdSubscriptionIdHandler =
  defineHandler({
    param: v.object({
      appId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
            examples: [null],
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.metadata({ examples: [null] }),
      ),
      'subscription-id': v.pipe(
        v.pipe(
          v.string(),
          v.metadata({ type: 'integer', format: 'int64', examples: [null] }),
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
  })

export const postMetaNetworkOrigins202609IpRangesWebhookSubscriptionsAppIdSubscriptionIdTestHandler =
  defineHandler({
    param: v.object({
      appId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
            examples: [null],
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.metadata({ examples: [null] }),
      ),
      'subscription-id': v.pipe(
        v.pipe(
          v.string(),
          v.metadata({ type: 'integer', format: 'int64', examples: [null] }),
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
  })
