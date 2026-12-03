import { t } from 'elysia'

export const IpRangeSchema = t.Object(
  {
    cidr: t.String({ example: null, description: 'The CIDR notation representing the IP range.' }),
    description: t.String({ example: null, description: 'A description of the IP range.' }),
    direction: t.UnionEnum(['EGRESS', 'INGRESS'], {
      example: null,
      description: 'The direction of the IP traffic, which can be INGRESS or EGRESS.',
      default: undefined,
    }),
    service: t.UnionEnum(['API', 'DNS', 'EMAIL', 'TEST_SERVICE', 'WEB_SCRAPING'], {
      example: null,
      description:
        'The service associated with the IP range, such as EMAIL, API, DNS, or WEB_SCRAPING.',
      default: undefined,
    }),
  },
  { example: null },
)

export const CollectionResponseIpRangeNoPagingSchema = t.Object(
  {
    results: t.Array(IpRangeSchema, {
      example: null,
      description:
        'An array of IpRange objects, each representing a specific IP range with associated metadata such as CIDR, direction, service, and description.',
    }),
  },
  { example: null },
)

export const WebhookSubscriptionSchema = t.Object(
  {
    appId: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description:
        'The unique identifier of the application that owns the webhook subscription. It is an integer.',
    }),
    createdAt: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: null,
      description:
        'The timestamp when the webhook subscription was created, represented as an integer in int64 format.',
    }),
    createdByUserId: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description:
          'The unique identifier of the user who created the webhook subscription. It is an integer.',
      }),
    ),
    id: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: null,
      description:
        'The unique identifier of the webhook subscription. It is an integer formatted as int64.',
    }),
    portalId: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description:
        'The unique identifier of the HubSpot portal associated with the webhook subscription. It is an integer.',
    }),
    updatedAt: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: null,
      description:
        'The timestamp when the webhook subscription was last updated, represented as an integer in int64 format.',
    }),
    webhookUrl: t.String({
      example: null,
      description: 'The URL to which the webhook events will be sent. It is a string.',
    }),
  },
  { example: null },
)

export const CollectionResponseWebhookSubscriptionNoPagingSchema = t.Object(
  {
    results: t.Array(WebhookSubscriptionSchema, {
      example: null,
      description:
        'An array of webhook subscriptions. Each item in the array is a WebhookSubscription object.',
    }),
  },
  { example: null },
)

export const ErrorDetailSchema = t.Object(
  {
    code: t.Optional(
      t.String({ example: null, description: 'The status code associated with the error detail' }),
    ),
    context: t.Optional(
      t.Record(t.String(), t.Array(t.String({ example: null }), { example: null }), {
        example: '{missingScopes=[scope1, scope2]}',
        description: 'Context about the error condition',
      }),
    ),
    in: t.Optional(
      t.String({
        example: null,
        description: 'The name of the field or parameter in which the error was found.',
      }),
    ),
    message: t.String({
      example: null,
      description:
        'A human readable message describing the error along with remediation steps where appropriate',
    }),
    subCategory: t.Optional(
      t.String({
        example: null,
        description: 'A specific category that contains more specific detail about the error',
      }),
    ),
  },
  {
    example: null,
    description:
      'Represents detailed information about an error that occurred in the API. This component is used to provide additional context and specifics about errors, typically as part of an error response.',
  },
)

export const ErrorSchema = t.Object(
  {
    category: t.String({ example: null, description: 'The error category' }),
    context: t.Optional(
      t.Record(t.String(), t.Array(t.String({ example: null }), { example: null }), {
        example: '{invalidPropertyName=[propertyValue], missingScopes=[scope1, scope2]}',
        description: 'Context about the error condition',
      }),
    ),
    correlationId: t.String({
      format: 'uuid',
      example: 'aeb5f871-7f07-4993-9211-075dc63e7cbf',
      description:
        'A unique identifier for the request. Include this value with any error reports or support tickets',
    }),
    errors: t.Optional(
      t.Array(ErrorDetailSchema, {
        example: null,
        description: 'further information about the error',
      }),
    ),
    links: t.Optional(
      t.Record(t.String(), t.String({ example: null }), {
        example: null,
        description:
          'A map of link names to associated URIs containing documentation about the error or recommended remediation steps',
      }),
    ),
    message: t.String({
      example: 'An error occurred',
      description:
        'A human readable message describing the error along with remediation steps where appropriate',
    }),
    subCategory: t.Optional(
      t.String({
        example: null,
        description: 'A specific category that contains more specific detail about the error',
      }),
    ),
  },
  {
    example: {
      message: 'Invalid input (details will vary based on the error)',
      correlationId: 'aeb5f871-7f07-4993-9211-075dc63e7cbf',
      category: 'VALIDATION_ERROR',
      links: { 'knowledge-base': 'https://www.hubspot.com/products/service/knowledge-base' },
    },
    description:
      'Represents an error response returned by the API when an operation fails. This component is used in various endpoints to provide detailed information about the error encountered.',
  },
)

export const WebhookSubscriptionRequestSchema = t.Object(
  {
    webhookUrl: t.String({
      example: null,
      description:
        'The URL to which webhook events will be sent. This must be a valid URL in string format.',
    }),
  },
  { example: null },
)
