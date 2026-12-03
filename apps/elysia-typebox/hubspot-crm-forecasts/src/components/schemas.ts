import { t } from 'elysia'

export const AssociatedIdSchema = t.Object(
  {
    id: t.String({
      example: null,
      description: 'The unique identifier for the associated object. It is a string.',
    }),
    type: t.String({
      example: 'deal_to_contact',
      description: 'The type of association between the objects. It is a string.',
    }),
  },
  { example: null, description: 'Contains the id and type of an association' },
)

export const NextPageSchema = t.Object(
  {
    after: t.String({
      example: null,
      description: 'A string token used to retrieve the next page of results.',
    }),
    link: t.Optional(
      t.String({
        example: null,
        description: 'A string URL that provides the link to the next page of results.',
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
        'A string token that indicates the position before the current page, used for navigating to the previous page in a paginated list.',
    }),
    link: t.Optional(
      t.String({
        example: null,
        description: 'A string URL that provides a direct link to the previous page of results.',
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

export const CollectionResponseAssociatedIdSchema = t.Object(
  {
    paging: t.Optional(PagingSchema),
    results: t.Array(AssociatedIdSchema, {
      example: null,
      description:
        'An array of associated IDs, each represented by an object of type AssociatedId.',
    }),
  },
  {
    example: null,
    description:
      'Represents a collection of associated IDs returned by an API request, including pagination details for navigating through the results.',
  },
)

export const ForwardPagingSchema = t.Object(
  { next: t.Optional(NextPageSchema) },
  {
    example: null,
    description:
      'Paging information for forward-only pagination. Contains the next page reference when more results are available; omitted or empty on the last page.',
  },
)

export const ValueWithTimestampSchema = t.Object(
  {
    sourceId: t.Optional(
      t.String({
        example: null,
        description:
          'The unique identifier of the source from which the value originated, represented as a string.',
      }),
    ),
    sourceLabel: t.Optional(
      t.String({
        example: null,
        description: 'A label describing the source of the value, represented as a string.',
      }),
    ),
    sourceType: t.String({
      example: null,
      description: 'The type of source from which the value originated, represented as a string.',
    }),
    timestamp: t.Date({
      example: null,
      description: 'The date and time when the value was recorded, in ISO 8601 format.',
    }),
    updatedByUserId: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'The ID of the user who updated the value, represented as an integer.',
      }),
    ),
    value: t.String({
      example: null,
      description: 'The value associated with the timestamp, represented as a string.',
    }),
  },
  { example: null, description: 'Property model that includes timestamp.' },
)

export const PublicObjectWarningSchema = t.Object(
  {
    category: t.String({
      example: null,
      description: 'A string indicating the category of the warning.',
    }),
    context: t.Record(t.String(), t.String({ example: null }), {
      example: null,
      description:
        'An object containing additional context about the warning, with string properties.',
    }),
    message: t.String({ example: null, description: 'A string containing the warning message.' }),
  },
  {
    example: null,
    description:
      'Represents a warning message related to a public object in HubSpot, providing details about the nature and context of the warning.',
  },
)

export const SimplePublicObjectWithAssociationsSchema = t.Object(
  {
    archived: t.Boolean({
      example: null,
      description: 'A boolean indicating whether this CRM object is archived.',
    }),
    archivedAt: t.Optional(
      t.Date({
        example: null,
        description: 'The date and time when this CRM object was archived, in ISO 8601 format.',
      }),
    ),
    associations: t.Optional(
      t.Record(t.String(), CollectionResponseAssociatedIdSchema, {
        example: null,
        description:
          'A map of associated object types to their associated IDs for this CRM object.',
      }),
    ),
    createdAt: t.Date({
      example: null,
      description: 'The date and time when this CRM object was created, in ISO 8601 format.',
    }),
    id: t.String({ example: null, description: 'The unique identifier for this CRM object.' }),
    objectWriteTraceId: t.Optional(
      t.String({
        example: null,
        description: 'A trace ID used for tracking changes to this CRM object.',
      }),
    ),
    properties: t.Record(t.String(), t.String({ example: null }), {
      example: null,
      description: 'A map of property names to their current values for this CRM object.',
    }),
    propertiesWithHistory: t.Optional(
      t.Record(t.String(), t.Array(ValueWithTimestampSchema, { example: null }), {
        example: null,
        description:
          'A map of property names to their values along with a history of changes, including timestamps.',
      }),
    ),
    updatedAt: t.Date({
      example: null,
      description: 'The date and time when this CRM object was last updated, in ISO 8601 format.',
    }),
    url: t.Optional(
      t.String({ example: null, description: 'The URL where this CRM object can be accessed.' }),
    ),
    warnings: t.Optional(
      t.Array(PublicObjectWarningSchema, {
        example: null,
        description:
          'An array of warnings related to this CRM object, each containing a category, message, and context.',
      }),
    ),
  },
  {
    example: null,
    description:
      'Represents a CRM object along with its properties, timestamps, and a set of associated object IDs grouped by association type.',
  },
)

export const CollectionResponseSimplePublicObjectWithAssociationsForwardPagingSchema = t.Object(
  {
    paging: t.Optional(ForwardPagingSchema),
    results: t.Array(SimplePublicObjectWithAssociationsSchema, {
      example: null,
      description:
        'An array of SimplePublicObjectWithAssociations, each representing a CRM object and its associated data.',
    }),
  },
  {
    example: null,
    description:
      'Represents a paginated collection response that includes simple public objects with their associations. This component is used to handle the results and pagination details when retrieving a list of objects from the API.',
  },
)

export const SimplePublicObjectSchema = t.Object(
  {
    archived: t.Boolean({
      example: null,
      description: 'A boolean indicating whether this object is archived.',
    }),
    archivedAt: t.Optional(
      t.Date({
        example: null,
        description: 'The date and time when this object was archived, in ISO 8601 format.',
      }),
    ),
    createdAt: t.Date({
      example: null,
      description: 'The date and time when this object was created, in ISO 8601 format.',
    }),
    id: t.String({
      example: null,
      description: 'The unique identifier for this object, represented as a string.',
    }),
    objectWriteTraceId: t.Optional(
      t.String({
        example: null,
        description: 'A string representing the trace ID for write operations on this object.',
      }),
    ),
    properties: t.Record(t.String(), t.String({ example: null }), {
      example: null,
      description: 'A map of property names to their values, where each value is a string.',
    }),
    propertiesWithHistory: t.Optional(
      t.Record(t.String(), t.Array(ValueWithTimestampSchema, { example: null }), {
        example: null,
        description:
          'A map of property names to their historical values, each represented as an array of ValueWithTimestamp objects.',
      }),
    ),
    updatedAt: t.Date({
      example: null,
      description: 'The date and time when this object was last updated, in ISO 8601 format.',
    }),
    url: t.Optional(
      t.String({
        example: null,
        description: 'A string containing the URL associated with this object.',
      }),
    ),
    warnings: t.Optional(
      t.Array(PublicObjectWarningSchema, {
        example: null,
        description:
          'An array of warnings related to this object, each represented as a PublicObjectWarning.',
      }),
    ),
  },
  { example: null, description: 'A simple public object.' },
)

export const CollectionResponseWithTotalSimplePublicObjectSchema = t.Object(
  {
    paging: t.Optional(PagingSchema),
    results: t.Array(SimplePublicObjectSchema, {
      example: null,
      description:
        'An array of SimplePublicObject items, each representing an individual object in the collection.',
    }),
    total: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description: 'The number of available results',
    }),
  },
  {
    example: null,
    description:
      'Represents a list of simple objects returned from an API request, along with the total count of objects available.',
  },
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

export const FilterSchema = t.Object(
  {
    highValue: t.Optional(
      t.String({
        example: null,
        description: 'The upper bound value used for range queries. It is a string.',
      }),
    ),
    operator: t.UnionEnum(
      [
        'BETWEEN',
        'CONTAINS_TOKEN',
        'EQ',
        'GT',
        'GTE',
        'HAS_PROPERTY',
        'IN',
        'LT',
        'LTE',
        'NEQ',
        'NOT_CONTAINS_TOKEN',
        'NOT_HAS_PROPERTY',
        'NOT_IN',
      ],
      {
        example: null,
        description:
          "The operator that defines the type of comparison to be performed. Valid values include 'EQ', 'NEQ', 'LT', 'LTE', 'GT', 'GTE', 'BETWEEN', 'IN', 'NOT_IN', 'HAS_PROPERTY', 'NOT_HAS_PROPERTY', 'CONTAINS_TOKEN', and 'NOT_CONTAINS_TOKEN'.",
        default: undefined,
      },
    ),
    propertyName: t.String({
      example: null,
      description: 'The name of the property on which the filter is applied. It is a string.',
    }),
    value: t.Optional(
      t.String({
        example: null,
        description:
          'The value to compare against the property specified by propertyName. It is a string.',
      }),
    ),
    values: t.Optional(
      t.Array(t.String({ example: null }), {
        example: null,
        description: 'An array of string values used for multi-value comparisons.',
      }),
    ),
  },
  {
    example: null,
    description:
      'Defines a single condition for searching CRM objects, specifying the property to filter on, the operator to use (such as equals, greater than, or contains), and the value(s) to compare against. ',
  },
)

export const FilterGroupSchema = t.Object(
  {
    filters: t.Array(FilterSchema, {
      example: null,
      description:
        'An array of filter objects that define the criteria for the search. Each filter specifies a property, an operator, and a value to match against.',
    }),
  },
  {
    example: null,
    description:
      'Represents a group of filters used to query data within HubSpot. This component is used to define criteria for filtering records in various API endpoints.',
  },
)

export const PublicObjectSearchRequestSchema = t.Object(
  {
    after: t.String({
      example: null,
      description:
        'A string used as a paging cursor token to retrieve results after a specific point.',
    }),
    filterGroups: t.Array(FilterGroupSchema, {
      example: null,
      description:
        'An array of filter groups to apply to the search. Each filter group contains multiple filters that define the search criteria.',
    }),
    limit: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description: 'An integer specifying the maximum number of results to return.',
    }),
    properties: t.Array(t.String({ example: null }), {
      example: null,
      description:
        'An array of strings specifying which properties of the objects should be returned in the search results.',
    }),
    query: t.Optional(
      t.String({
        example: null,
        description: 'A string representing the search query to be applied.',
      }),
    ),
    sorts: t.Array(t.String({ example: null }), {
      example: null,
      description: 'An array of strings indicating the sorting order of the search results.',
    }),
  },
  { example: null, description: 'Describes a search request' },
)
