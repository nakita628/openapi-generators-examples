import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const AssociatedIdSchema = Type.Object(
  {
    id: Type.String({
      description: 'The unique identifier for the associated object. It is a string.',
      examples: [null],
    }),
    type: Type.String({
      description: 'The type of association between the objects. It is a string.',
      examples: ['deal_to_contact'],
    }),
  },
  {
    ref: 'AssociatedId',
    description: 'Contains the id and type of an association',
    examples: [null],
  },
)

export type AssociatedId = Static<typeof AssociatedIdSchema>

export const NextPageSchema = Type.Object(
  {
    after: Type.String({
      description: 'A string token used to retrieve the next page of results.',
      examples: [null],
    }),
    link: Type.Optional(
      Type.String({
        description: 'A string URL that provides the link to the next page of results.',
        examples: [null],
      }),
    ),
  },
  {
    ref: 'NextPage',
    description:
      'Specifies the paging information needed to retrieve the next set of results in a paginated API response',
    examples: [null],
  },
)

export type NextPage = Static<typeof NextPageSchema>

export const PreviousPageSchema = Type.Object(
  {
    before: Type.String({
      description:
        'A string token that indicates the position before the current page, used for navigating to the previous page in a paginated list.',
      examples: [null],
    }),
    link: Type.Optional(
      Type.String({
        description: 'A string URL that provides a direct link to the previous page of results.',
        examples: [null],
      }),
    ),
  },
  {
    ref: 'PreviousPage',
    description:
      'specifies the paging information needed to retrieve the previous set of results in a paginated API response',
    examples: [null],
  },
)

export type PreviousPage = Static<typeof PreviousPageSchema>

export const PagingSchema = Type.Object(
  { next: Type.Optional(NextPageSchema), prev: Type.Optional(PreviousPageSchema) },
  {
    ref: 'Paging',
    description:
      'Represents the pagination information for navigating through a list of results in the API. It provides details on how to access the previous or next set of results.',
    examples: [null],
  },
)

export type Paging = Static<typeof PagingSchema>

export const CollectionResponseAssociatedIdSchema = Type.Object(
  {
    paging: Type.Optional(PagingSchema),
    results: Type.Array(AssociatedIdSchema, {
      description:
        'An array of associated IDs, each represented by an object of type AssociatedId.',
      examples: [null],
    }),
  },
  {
    ref: 'CollectionResponseAssociatedId',
    description:
      'Represents a collection of associated IDs returned by an API request, including pagination details for navigating through the results.',
    examples: [null],
  },
)

export type CollectionResponseAssociatedId = Static<typeof CollectionResponseAssociatedIdSchema>

export const ForwardPagingSchema = Type.Object(
  { next: Type.Optional(NextPageSchema) },
  {
    ref: 'ForwardPaging',
    description:
      'Paging information for forward-only pagination. Contains the next page reference when more results are available; omitted or empty on the last page.',
    examples: [null],
  },
)

export type ForwardPaging = Static<typeof ForwardPagingSchema>

export const ValueWithTimestampSchema = Type.Object(
  {
    sourceId: Type.Optional(
      Type.String({
        description:
          'The unique identifier of the source from which the value originated, represented as a string.',
        examples: [null],
      }),
    ),
    sourceLabel: Type.Optional(
      Type.String({
        description: 'A label describing the source of the value, represented as a string.',
        examples: [null],
      }),
    ),
    sourceType: Type.String({
      description: 'The type of source from which the value originated, represented as a string.',
      examples: [null],
    }),
    timestamp: Type.String({
      format: 'date-time',
      description: 'The date and time when the value was recorded, in ISO 8601 format.',
      examples: [null],
    }),
    updatedByUserId: Type.Optional(
      Type.Integer({
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The ID of the user who updated the value, represented as an integer.',
        examples: [null],
      }),
    ),
    value: Type.String({
      description: 'The value associated with the timestamp, represented as a string.',
      examples: [null],
    }),
  },
  {
    ref: 'ValueWithTimestamp',
    description: 'Property model that includes timestamp.',
    examples: [null],
  },
)

export type ValueWithTimestamp = Static<typeof ValueWithTimestampSchema>

export const PublicObjectWarningSchema = Type.Object(
  {
    category: Type.String({
      description: 'A string indicating the category of the warning.',
      examples: [null],
    }),
    context: Type.Record(Type.String(), Type.String({ examples: [null] }), {
      description:
        'An object containing additional context about the warning, with string properties.',
      examples: [null],
    }),
    message: Type.String({
      description: 'A string containing the warning message.',
      examples: [null],
    }),
  },
  {
    ref: 'PublicObjectWarning',
    description:
      'Represents a warning message related to a public object in HubSpot, providing details about the nature and context of the warning.',
    examples: [null],
  },
)

export type PublicObjectWarning = Static<typeof PublicObjectWarningSchema>

export const SimplePublicObjectWithAssociationsSchema = Type.Object(
  {
    archived: Type.Boolean({
      description: 'A boolean indicating whether this CRM object is archived.',
      examples: [null],
    }),
    archivedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date and time when this CRM object was archived, in ISO 8601 format.',
        examples: [null],
      }),
    ),
    associations: Type.Optional(
      Type.Record(Type.String(), CollectionResponseAssociatedIdSchema, {
        description:
          'A map of associated object types to their associated IDs for this CRM object.',
        examples: [null],
      }),
    ),
    createdAt: Type.String({
      format: 'date-time',
      description: 'The date and time when this CRM object was created, in ISO 8601 format.',
      examples: [null],
    }),
    id: Type.String({
      description: 'The unique identifier for this CRM object.',
      examples: [null],
    }),
    objectWriteTraceId: Type.Optional(
      Type.String({
        description: 'A trace ID used for tracking changes to this CRM object.',
        examples: [null],
      }),
    ),
    properties: Type.Record(Type.String(), Type.String({ examples: [null] }), {
      description: 'A map of property names to their current values for this CRM object.',
      examples: [null],
    }),
    propertiesWithHistory: Type.Optional(
      Type.Record(Type.String(), Type.Array(ValueWithTimestampSchema, { examples: [null] }), {
        description:
          'A map of property names to their values along with a history of changes, including timestamps.',
        examples: [null],
      }),
    ),
    updatedAt: Type.String({
      format: 'date-time',
      description: 'The date and time when this CRM object was last updated, in ISO 8601 format.',
      examples: [null],
    }),
    url: Type.Optional(
      Type.String({
        description: 'The URL where this CRM object can be accessed.',
        examples: [null],
      }),
    ),
    warnings: Type.Optional(
      Type.Array(PublicObjectWarningSchema, {
        description:
          'An array of warnings related to this CRM object, each containing a category, message, and context.',
        examples: [null],
      }),
    ),
  },
  {
    ref: 'SimplePublicObjectWithAssociations',
    description:
      'Represents a CRM object along with its properties, timestamps, and a set of associated object IDs grouped by association type.',
    examples: [null],
  },
)

export type SimplePublicObjectWithAssociations = Static<
  typeof SimplePublicObjectWithAssociationsSchema
>

export const CollectionResponseSimplePublicObjectWithAssociationsForwardPagingSchema = Type.Object(
  {
    paging: Type.Optional(ForwardPagingSchema),
    results: Type.Array(SimplePublicObjectWithAssociationsSchema, {
      description:
        'An array of SimplePublicObjectWithAssociations, each representing a CRM object and its associated data.',
      examples: [null],
    }),
  },
  {
    ref: 'CollectionResponseSimplePublicObjectWithAssociationsForwardPaging',
    description:
      'Represents a paginated collection response that includes simple public objects with their associations. This component is used to handle the results and pagination details when retrieving a list of objects from the API.',
    examples: [null],
  },
)

export type CollectionResponseSimplePublicObjectWithAssociationsForwardPaging = Static<
  typeof CollectionResponseSimplePublicObjectWithAssociationsForwardPagingSchema
>

export const SimplePublicObjectSchema = Type.Object(
  {
    archived: Type.Boolean({
      description: 'A boolean indicating whether this object is archived.',
      examples: [null],
    }),
    archivedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date and time when this object was archived, in ISO 8601 format.',
        examples: [null],
      }),
    ),
    createdAt: Type.String({
      format: 'date-time',
      description: 'The date and time when this object was created, in ISO 8601 format.',
      examples: [null],
    }),
    id: Type.String({
      description: 'The unique identifier for this object, represented as a string.',
      examples: [null],
    }),
    objectWriteTraceId: Type.Optional(
      Type.String({
        description: 'A string representing the trace ID for write operations on this object.',
        examples: [null],
      }),
    ),
    properties: Type.Record(Type.String(), Type.String({ examples: [null] }), {
      description: 'A map of property names to their values, where each value is a string.',
      examples: [null],
    }),
    propertiesWithHistory: Type.Optional(
      Type.Record(Type.String(), Type.Array(ValueWithTimestampSchema, { examples: [null] }), {
        description:
          'A map of property names to their historical values, each represented as an array of ValueWithTimestamp objects.',
        examples: [null],
      }),
    ),
    updatedAt: Type.String({
      format: 'date-time',
      description: 'The date and time when this object was last updated, in ISO 8601 format.',
      examples: [null],
    }),
    url: Type.Optional(
      Type.String({
        description: 'A string containing the URL associated with this object.',
        examples: [null],
      }),
    ),
    warnings: Type.Optional(
      Type.Array(PublicObjectWarningSchema, {
        description:
          'An array of warnings related to this object, each represented as a PublicObjectWarning.',
        examples: [null],
      }),
    ),
  },
  { ref: 'SimplePublicObject', description: 'A simple public object.', examples: [null] },
)

export type SimplePublicObject = Static<typeof SimplePublicObjectSchema>

export const CollectionResponseWithTotalSimplePublicObjectSchema = Type.Object(
  {
    paging: Type.Optional(PagingSchema),
    results: Type.Array(SimplePublicObjectSchema, {
      description:
        'An array of SimplePublicObject items, each representing an individual object in the collection.',
      examples: [null],
    }),
    total: Type.Integer({
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The number of available results',
      examples: [null],
    }),
  },
  {
    ref: 'CollectionResponseWithTotalSimplePublicObject',
    description:
      'Represents a list of simple objects returned from an API request, along with the total count of objects available.',
    examples: [null],
  },
)

export type CollectionResponseWithTotalSimplePublicObject = Static<
  typeof CollectionResponseWithTotalSimplePublicObjectSchema
>

export const ErrorDetailSchema = Type.Object(
  {
    code: Type.Optional(
      Type.String({
        description: 'The status code associated with the error detail',
        examples: [null],
      }),
    ),
    context: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Array(Type.String({ examples: [null] }), { examples: [null] }),
        {
          description: 'Context about the error condition',
          examples: ['{missingScopes=[scope1, scope2]}'],
        },
      ),
    ),
    in: Type.Optional(
      Type.String({
        description: 'The name of the field or parameter in which the error was found.',
        examples: [null],
      }),
    ),
    message: Type.String({
      description:
        'A human readable message describing the error along with remediation steps where appropriate',
      examples: [null],
    }),
    subCategory: Type.Optional(
      Type.String({
        description: 'A specific category that contains more specific detail about the error',
        examples: [null],
      }),
    ),
  },
  {
    ref: 'ErrorDetail',
    description:
      'Represents detailed information about an error that occurred in the API. This component is used to provide additional context and specifics about errors, typically as part of an error response.',
    examples: [null],
  },
)

export type ErrorDetail = Static<typeof ErrorDetailSchema>

export const ErrorSchema = Type.Object(
  {
    category: Type.String({ description: 'The error category', examples: [null] }),
    context: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Array(Type.String({ examples: [null] }), { examples: [null] }),
        {
          description: 'Context about the error condition',
          examples: ['{invalidPropertyName=[propertyValue], missingScopes=[scope1, scope2]}'],
        },
      ),
    ),
    correlationId: Type.String({
      format: 'uuid',
      description:
        'A unique identifier for the request. Include this value with any error reports or support tickets',
      examples: ['aeb5f871-7f07-4993-9211-075dc63e7cbf'],
    }),
    errors: Type.Optional(
      Type.Array(ErrorDetailSchema, {
        description: 'further information about the error',
        examples: [null],
      }),
    ),
    links: Type.Optional(
      Type.Record(Type.String(), Type.String({ examples: [null] }), {
        description:
          'A map of link names to associated URIs containing documentation about the error or recommended remediation steps',
        examples: [null],
      }),
    ),
    message: Type.String({
      description:
        'A human readable message describing the error along with remediation steps where appropriate',
      examples: ['An error occurred'],
    }),
    subCategory: Type.Optional(
      Type.String({
        description: 'A specific category that contains more specific detail about the error',
        examples: [null],
      }),
    ),
  },
  {
    ref: 'Error',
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
  },
)

export type Error = Static<typeof ErrorSchema>

export const FilterSchema = Type.Object(
  {
    highValue: Type.Optional(
      Type.String({
        description: 'The upper bound value used for range queries. It is a string.',
        examples: [null],
      }),
    ),
    operator: Type.Union(
      [
        Type.Literal('BETWEEN'),
        Type.Literal('CONTAINS_TOKEN'),
        Type.Literal('EQ'),
        Type.Literal('GT'),
        Type.Literal('GTE'),
        Type.Literal('HAS_PROPERTY'),
        Type.Literal('IN'),
        Type.Literal('LT'),
        Type.Literal('LTE'),
        Type.Literal('NEQ'),
        Type.Literal('NOT_CONTAINS_TOKEN'),
        Type.Literal('NOT_HAS_PROPERTY'),
        Type.Literal('NOT_IN'),
      ],
      {
        description:
          "The operator that defines the type of comparison to be performed. Valid values include 'EQ', 'NEQ', 'LT', 'LTE', 'GT', 'GTE', 'BETWEEN', 'IN', 'NOT_IN', 'HAS_PROPERTY', 'NOT_HAS_PROPERTY', 'CONTAINS_TOKEN', and 'NOT_CONTAINS_TOKEN'.",
        examples: [null],
      },
    ),
    propertyName: Type.String({
      description: 'The name of the property on which the filter is applied. It is a string.',
      examples: [null],
    }),
    value: Type.Optional(
      Type.String({
        description:
          'The value to compare against the property specified by propertyName. It is a string.',
        examples: [null],
      }),
    ),
    values: Type.Optional(
      Type.Array(Type.String({ examples: [null] }), {
        description: 'An array of string values used for multi-value comparisons.',
        examples: [null],
      }),
    ),
  },
  {
    ref: 'Filter',
    description:
      'Defines a single condition for searching CRM objects, specifying the property to filter on, the operator to use (such as equals, greater than, or contains), and the value(s) to compare against. ',
    examples: [null],
  },
)

export type Filter = Static<typeof FilterSchema>

export const FilterGroupSchema = Type.Object(
  {
    filters: Type.Array(FilterSchema, {
      description:
        'An array of filter objects that define the criteria for the search. Each filter specifies a property, an operator, and a value to match against.',
      examples: [null],
    }),
  },
  {
    ref: 'FilterGroup',
    description:
      'Represents a group of filters used to query data within HubSpot. This component is used to define criteria for filtering records in various API endpoints.',
    examples: [null],
  },
)

export type FilterGroup = Static<typeof FilterGroupSchema>

export const PublicObjectSearchRequestSchema = Type.Object(
  {
    after: Type.String({
      description:
        'A string used as a paging cursor token to retrieve results after a specific point.',
      examples: [null],
    }),
    filterGroups: Type.Array(FilterGroupSchema, {
      description:
        'An array of filter groups to apply to the search. Each filter group contains multiple filters that define the search criteria.',
      examples: [null],
    }),
    limit: Type.Integer({
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'An integer specifying the maximum number of results to return.',
      examples: [null],
    }),
    properties: Type.Array(Type.String({ examples: [null] }), {
      description:
        'An array of strings specifying which properties of the objects should be returned in the search results.',
      examples: [null],
    }),
    query: Type.Optional(
      Type.String({
        description: 'A string representing the search query to be applied.',
        examples: [null],
      }),
    ),
    sorts: Type.Array(Type.String({ examples: [null] }), {
      description: 'An array of strings indicating the sorting order of the search results.',
      examples: [null],
    }),
  },
  { ref: 'PublicObjectSearchRequest', description: 'Describes a search request', examples: [null] },
)

export type PublicObjectSearchRequest = Static<typeof PublicObjectSearchRequestSchema>

export const DeveloperHapikeySecurityScheme = { type: 'apiKey', name: 'hapikey', in: 'query' }
export const Oauth2SecurityScheme = {
  type: 'oauth2',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://app.hubspot.com/oauth/authorize',
      tokenUrl: 'https://api.hubapi.com/oauth/v1/token',
      scopes: {
        'cpq.price_books.read': '',
        'crm.objects.appointments.read': '',
        'crm.objects.appointments.sensitive.read.v2': '',
        'crm.objects.appointments.sensitive.write.v2': '',
        'crm.objects.appointments.write': '',
        'crm.objects.calls.read': '',
        'crm.objects.calls.write': '',
        'crm.objects.carts.read': '',
        'crm.objects.carts.write': '',
        'crm.objects.commercepayments.read': '',
        'crm.objects.commercepayments.write': '',
        'crm.objects.companies.highly_sensitive.read.v2': '',
        'crm.objects.companies.highly_sensitive.write.v2': '',
        'crm.objects.companies.read': '',
        'crm.objects.companies.sensitive.read.v2': '',
        'crm.objects.companies.sensitive.write.v2': '',
        'crm.objects.companies.write': '',
        'crm.objects.contacts.highly_sensitive.read.v2': '',
        'crm.objects.contacts.highly_sensitive.write.v2': '',
        'crm.objects.contacts.read': '',
        'crm.objects.contacts.sensitive.read.v2': '',
        'crm.objects.contacts.sensitive.write.v2': '',
        'crm.objects.contacts.write': '',
        'crm.objects.contracts.read': '',
        'crm.objects.courses.read': '',
        'crm.objects.courses.write': '',
        'crm.objects.custom.highly_sensitive.read.v2': '',
        'crm.objects.custom.highly_sensitive.write.v2': '',
        'crm.objects.custom.read': '',
        'crm.objects.custom.sensitive.read.v2': '',
        'crm.objects.custom.sensitive.write.v2': '',
        'crm.objects.custom.write': '',
        'crm.objects.deal_plan_milestones.read': '',
        'crm.objects.deal_plan_milestones.write': '',
        'crm.objects.deal_plans.read': '',
        'crm.objects.deal_plans.write': '',
        'crm.objects.deal_splits.read': '',
        'crm.objects.deal_splits.write': '',
        'crm.objects.deals.highly_sensitive.read.v2': '',
        'crm.objects.deals.highly_sensitive.write.v2': '',
        'crm.objects.deals.read': '',
        'crm.objects.deals.sensitive.read.v2': '',
        'crm.objects.deals.sensitive.write.v2': '',
        'crm.objects.deals.write': '',
        'crm.objects.emails.read': '',
        'crm.objects.emails.write': '',
        'crm.objects.feedback_submissions.read': '',
        'crm.objects.forecasts.read': '',
        'crm.objects.goals.read': '',
        'crm.objects.goals.write': '',
        'crm.objects.invoices.read': '',
        'crm.objects.invoices.write': '',
        'crm.objects.leads.read': '',
        'crm.objects.leads.write': '',
        'crm.objects.line_items.read': '',
        'crm.objects.line_items.write': '',
        'crm.objects.listings.read': '',
        'crm.objects.listings.write': '',
        'crm.objects.meetings.read': '',
        'crm.objects.meetings.write': '',
        'crm.objects.notes.read': '',
        'crm.objects.notes.write': '',
        'crm.objects.orders.read': '',
        'crm.objects.orders.write': '',
        'crm.objects.partner-clients.read': '',
        'crm.objects.partner-clients.write': '',
        'crm.objects.partner-services.read': '',
        'crm.objects.partner-services.write': '',
        'crm.objects.products.read': '',
        'crm.objects.products.write': '',
        'crm.objects.projects.highly_sensitive.read': '',
        'crm.objects.projects.highly_sensitive.write': '',
        'crm.objects.projects.read': '',
        'crm.objects.projects.sensitive.read': '',
        'crm.objects.projects.sensitive.write': '',
        'crm.objects.projects.write': '',
        'crm.objects.quote_templates.read': '',
        'crm.objects.quotes.read': '',
        'crm.objects.quotes.write': '',
        'crm.objects.services.read': '',
        'crm.objects.services.write': '',
        'crm.objects.subscriptions.read': '',
        'crm.objects.subscriptions.write': '',
        'crm.objects.tasks.read': '',
        'crm.objects.tasks.write': '',
        'crm.objects.tickets.highly_sensitive.read': '',
        'crm.objects.tickets.highly_sensitive.write': '',
        'crm.objects.tickets.read': '',
        'crm.objects.tickets.sensitive.read': '',
        'crm.objects.tickets.sensitive.write': '',
        'crm.objects.tickets.write': '',
        'crm.objects.users.read': '',
        'crm.objects.users.write': '',
        'e-commerce': '',
        'media_bridge.read': '',
        oauth: '',
        'revenue.contracts.read': '',
      },
    },
  },
  'x-hubspot-app-availability': {
    'cpq.price_books.read': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.appointments.read': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.appointments.sensitive.read.v2': { portal: ['private'], developer: false },
    'crm.objects.appointments.sensitive.write.v2': { portal: ['private'], developer: false },
    'crm.objects.appointments.write': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.calls.read': { user: ['public', 'private'], developer: false },
    'crm.objects.calls.write': { user: ['public', 'private'], developer: false },
    'crm.objects.carts.read': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.carts.write': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.commercepayments.read': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.commercepayments.write': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.companies.highly_sensitive.read.v2': { portal: ['private'], developer: false },
    'crm.objects.companies.highly_sensitive.write.v2': { portal: ['private'], developer: false },
    'crm.objects.companies.read': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: true,
    },
    'crm.objects.companies.sensitive.read.v2': { portal: ['private'], developer: false },
    'crm.objects.companies.sensitive.write.v2': { portal: ['private'], developer: false },
    'crm.objects.companies.write': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.contacts.highly_sensitive.read.v2': { portal: ['private'], developer: false },
    'crm.objects.contacts.highly_sensitive.write.v2': { portal: ['private'], developer: false },
    'crm.objects.contacts.read': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: true,
    },
    'crm.objects.contacts.sensitive.read.v2': { portal: ['private'], developer: false },
    'crm.objects.contacts.sensitive.write.v2': { portal: ['private'], developer: false },
    'crm.objects.contacts.write': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.contracts.read': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.courses.read': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.courses.write': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.custom.highly_sensitive.read.v2': { portal: ['private'], developer: false },
    'crm.objects.custom.highly_sensitive.write.v2': { portal: ['private'], developer: false },
    'crm.objects.custom.read': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: true,
    },
    'crm.objects.custom.sensitive.read.v2': { portal: ['private'], developer: false },
    'crm.objects.custom.sensitive.write.v2': { portal: ['private'], developer: false },
    'crm.objects.custom.write': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: true,
    },
    'crm.objects.deal_plan_milestones.read': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.deal_plan_milestones.write': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.deal_plans.read': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.deal_plans.write': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.deal_splits.read': { portal: ['public', 'private'], developer: false },
    'crm.objects.deal_splits.write': { portal: ['public', 'private'], developer: false },
    'crm.objects.deals.highly_sensitive.read.v2': { portal: ['private'], developer: false },
    'crm.objects.deals.highly_sensitive.write.v2': { portal: ['private'], developer: false },
    'crm.objects.deals.read': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: true,
    },
    'crm.objects.deals.sensitive.read.v2': { portal: ['private'], developer: false },
    'crm.objects.deals.sensitive.write.v2': { portal: ['private'], developer: false },
    'crm.objects.deals.write': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.emails.read': { user: ['public', 'private'], developer: false },
    'crm.objects.emails.write': { user: ['public', 'private'], developer: false },
    'crm.objects.feedback_submissions.read': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.forecasts.read': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.goals.read': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.goals.write': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.invoices.read': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.invoices.write': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.leads.read': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.leads.write': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.line_items.read': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.line_items.write': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.listings.read': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.listings.write': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.meetings.read': { user: ['public', 'private'], developer: false },
    'crm.objects.meetings.write': { user: ['public', 'private'], developer: false },
    'crm.objects.notes.read': { user: ['public', 'private'], developer: false },
    'crm.objects.notes.write': { user: ['public', 'private'], developer: false },
    'crm.objects.orders.read': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.orders.write': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.partner-clients.read': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.partner-clients.write': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.partner-services.read': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.partner-services.write': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.products.read': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.products.write': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.projects.highly_sensitive.read': { portal: ['private'], developer: false },
    'crm.objects.projects.highly_sensitive.write': { portal: ['private'], developer: false },
    'crm.objects.projects.read': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.projects.sensitive.read': { portal: ['private'], developer: false },
    'crm.objects.projects.sensitive.write': { portal: ['private'], developer: false },
    'crm.objects.projects.write': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.quote_templates.read': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.quotes.read': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.quotes.write': { portal: ['public', 'private'], developer: false },
    'crm.objects.services.read': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.services.write': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.subscriptions.read': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.subscriptions.write': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.tasks.read': { user: ['public', 'private'], developer: false },
    'crm.objects.tasks.write': { user: ['public', 'private'], developer: false },
    'crm.objects.tickets.highly_sensitive.read': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.tickets.highly_sensitive.write': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.tickets.read': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.tickets.sensitive.read': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.tickets.sensitive.write': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.tickets.write': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.users.read': { portal: ['public', 'private'], developer: false },
    'crm.objects.users.write': { portal: ['public', 'private'], developer: false },
    'e-commerce': { portal: ['public', 'private'], developer: false },
    'media_bridge.read': { portal: ['public', 'private'], developer: false },
    oauth: { portal: ['public', 'private'], user: ['public', 'private'], developer: false },
    'revenue.contracts.read': { portal: ['public', 'private'], developer: false },
  },
}

export const ErrorResponse = {
  description: 'An error occurred.',
  content: { '*/*': { schema: resolver(toStandardSchemaV1(ErrorSchema)), example: null } },
}
