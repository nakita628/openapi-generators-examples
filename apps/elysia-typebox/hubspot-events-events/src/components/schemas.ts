import { t } from 'elysia'

export const NextPageSchema = t.Object(
  {
    after: t.String({
      example: null,
      description:
        'The cursor token to pass as the after query parameter to retrieve the next page of results.',
    }),
    link: t.Optional(
      t.String({
        example: null,
        description:
          'The full URL of the next page of results, with the after cursor token included as a query parameter.',
      }),
    ),
  },
  {
    example: null,
    description:
      'Specifies the paging information needed to retrieve the next set of results in a paginated API response',
  },
)

export const PreviousPageSchema = t.Object(
  {
    before: t.String({
      example: null,
      description:
        'The cursor token to pass as the before query parameter to retrieve the previous page of results.',
    }),
    link: t.Optional(
      t.String({
        example: null,
        description:
          'The full URL of the previous page of results, with the before cursor token included as a query parameter.',
      }),
    ),
  },
  {
    example: null,
    description:
      'specifies the paging information needed to retrieve the previous set of results in a paginated API response',
  },
)

export const PagingSchema = t.Object(
  { next: t.Optional(NextPageSchema), prev: t.Optional(PreviousPageSchema) },
  {
    example: null,
    description:
      'Represents the pagination information for navigating through a list of results in the API. It provides details on how to access the previous or next set of results.',
  },
)

export const ExternalUnifiedEventSchema = t.Object(
  {
    eventType: t.String({
      example: null,
      description:
        'The format of the `eventType` string is `ae{appId}_{eventTypeLabel}`, `pe{portalId}_{eventTypeLabel}`, or just `e_{eventTypeLabel}` for HubSpot events.',
    }),
    id: t.String({ example: null, description: 'A unique identifier for the event.' }),
    objectId: t.String({
      example: null,
      description: 'The objectId of the object which did the event.',
    }),
    objectType: t.String({
      example: null,
      description: 'The objectType for the object which did the event.',
    }),
    occurredAt: t.Date({
      example: null,
      description: 'An ISO 8601 timestamp when the event occurred.',
    }),
    properties: t.Record(t.String(), t.String({ example: null }), {
      example: null,
      description:
        'A key-value map of event-specific properties. The available properties depend on the event type definition.',
    }),
  },
  { example: null },
)

export const CollectionResponseExternalUnifiedEventSchema = t.Object(
  {
    paging: t.Optional(PagingSchema),
    results: t.Array(ExternalUnifiedEventSchema, {
      example: null,
      description:
        'An array of ExternalUnifiedEvent objects, each representing an individual event with its associated details.',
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

export const VisibleExternalEventTypeNamesSchema = t.Object(
  {
    eventTypes: t.Array(t.String({ example: null }), {
      example: null,
      description: 'List of event type names.',
    }),
  },
  { example: null },
)
