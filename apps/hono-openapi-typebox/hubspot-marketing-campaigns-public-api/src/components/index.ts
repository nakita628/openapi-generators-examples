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

export const PublicCampaignBatchUpdateItemSchema = Type.Object(
  {
    id: Type.String({
      description: 'The unique identifier for the campaign to be updated. It is a string.',
      examples: [null],
    }),
    properties: Type.Record(Type.String(), Type.String({ examples: [null] }), {
      description:
        'An object containing key-value pairs of the campaign properties to be updated. Each key is a property name, and each value is the new value for that property, represented as a string.',
      examples: [null],
    }),
  },
  { ref: 'PublicCampaignBatchUpdateItem', examples: [null] },
)

export type PublicCampaignBatchUpdateItem = Static<typeof PublicCampaignBatchUpdateItemSchema>

export const BatchInputPublicCampaignBatchUpdateItemSchema = Type.Object(
  {
    inputs: Type.Array(PublicCampaignBatchUpdateItemSchema, {
      description:
        'An array of PublicCampaignBatchUpdateItem objects, each containing the details required to update a specific campaign.',
      examples: [null],
    }),
  },
  { ref: 'BatchInputPublicCampaignBatchUpdateItem', examples: [null] },
)

export type BatchInputPublicCampaignBatchUpdateItem = Static<
  typeof BatchInputPublicCampaignBatchUpdateItemSchema
>

export const PublicCampaignDeleteInputSchema = Type.Object(
  {
    id: Type.String({
      description: 'The unique identifier of the campaign to be deleted. It is a string.',
      examples: [null],
    }),
  },
  { ref: 'PublicCampaignDeleteInput', examples: [null] },
)

export type PublicCampaignDeleteInput = Static<typeof PublicCampaignDeleteInputSchema>

export const BatchInputPublicCampaignDeleteInputSchema = Type.Object(
  {
    inputs: Type.Array(PublicCampaignDeleteInputSchema, {
      description:
        "An array of PublicCampaignDeleteInput objects, each representing a campaign to be deleted. Each object must include the campaign's unique identifier.",
      examples: [null],
    }),
  },
  { ref: 'BatchInputPublicCampaignDeleteInput', examples: [null] },
)

export type BatchInputPublicCampaignDeleteInput = Static<
  typeof BatchInputPublicCampaignDeleteInputSchema
>

export const PublicCampaignInputSchema = Type.Object(
  {
    properties: Type.Record(Type.String(), Type.String({ examples: [null] }), {
      description:
        "An object containing key-value pairs where each key is a property name and each value is a string representing the property's value. This object holds the various attributes of the campaign.",
      examples: [null],
    }),
  },
  { ref: 'PublicCampaignInput', examples: [null] },
)

export type PublicCampaignInput = Static<typeof PublicCampaignInputSchema>

export const BatchInputPublicCampaignInputSchema = Type.Object(
  {
    inputs: Type.Array(PublicCampaignInputSchema, {
      description:
        'An array of PublicCampaignInput objects, each representing the properties of a campaign to be created. This is a required field.',
      examples: [null],
    }),
  },
  { ref: 'BatchInputPublicCampaignInput', examples: [null] },
)

export type BatchInputPublicCampaignInput = Static<typeof BatchInputPublicCampaignInputSchema>

export const PublicCampaignReadInputSchema = Type.Object(
  {
    id: Type.String({
      description:
        'The unique identifier for the campaign. It is a string and is required to retrieve the campaign details.',
      examples: [null],
    }),
  },
  { ref: 'PublicCampaignReadInput', examples: [null] },
)

export type PublicCampaignReadInput = Static<typeof PublicCampaignReadInputSchema>

export const BatchInputPublicCampaignReadInputSchema = Type.Object(
  {
    inputs: Type.Array(PublicCampaignReadInputSchema, {
      description:
        'An array of PublicCampaignReadInput objects, each containing the ID of a campaign to be read. This property is required.',
      examples: [null],
    }),
  },
  { ref: 'BatchInputPublicCampaignReadInput', examples: [null] },
)

export type BatchInputPublicCampaignReadInput = Static<
  typeof BatchInputPublicCampaignReadInputSchema
>

export const PublicBusinessUnitSchema = Type.Object(
  {
    id: Type.Integer({
      description: 'The unique identifier for the business unit, represented as a 64-bit integer.',
      examples: [null],
    }),
  },
  { ref: 'PublicBusinessUnit', examples: [null] },
)

export type PublicBusinessUnit = Static<typeof PublicBusinessUnitSchema>

export const PublicCampaignSchema = Type.Object(
  {
    businessUnits: Type.Array(PublicBusinessUnitSchema, {
      description:
        'An array of business units associated with the campaign, where each business unit is represented by its unique identifier.',
      examples: [null],
    }),
    createdAt: Type.String({
      format: 'date-time',
      description: 'The date and time when the campaign was created, in ISO 8601 format.',
      examples: [null],
    }),
    id: Type.String({ description: 'The unique identifier for the campaign.', examples: [null] }),
    properties: Type.Record(Type.String(), Type.String({ examples: [null] }), {
      description:
        'A map of custom property names to their values, representing specific attributes of the campaign.',
      examples: [null],
    }),
    updatedAt: Type.String({
      format: 'date-time',
      description: 'The date and time when the campaign was last updated, in ISO 8601 format.',
      examples: [null],
    }),
  },
  { ref: 'PublicCampaign', examples: [null] },
)

export type PublicCampaign = Static<typeof PublicCampaignSchema>

export const BatchResponsePublicCampaignSchema = Type.Object(
  {
    completedAt: Type.String({
      format: 'date-time',
      description: 'The date and time when the batch operation was completed, in ISO 8601 format.',
      examples: [null],
    }),
    links: Type.Optional(
      Type.Record(Type.String(), Type.String({ examples: [null] }), {
        description:
          'A map of link names to associated URIs that provide additional information related to the batch operation.',
        examples: [null],
      }),
    ),
    requestedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The date and time when the batch operation was requested, in ISO 8601 format.',
        examples: [null],
      }),
    ),
    results: Type.Array(PublicCampaignSchema, {
      description:
        'An array of public campaign objects that represent the results of the batch operation.',
      examples: [null],
    }),
    startedAt: Type.String({
      format: 'date-time',
      description: 'The date and time when the batch operation started, in ISO 8601 format.',
      examples: [null],
    }),
    status: Type.Union(
      [
        Type.Literal('CANCELED'),
        Type.Literal('COMPLETE'),
        Type.Literal('PENDING'),
        Type.Literal('PROCESSING'),
      ],
      {
        description:
          "The current status of the batch operation. Valid values include 'PENDING', 'PROCESSING', 'CANCELED', and 'COMPLETE'.",
        examples: [null],
      },
    ),
  },
  { ref: 'BatchResponsePublicCampaign', examples: [null] },
)

export type BatchResponsePublicCampaign = Static<typeof BatchResponsePublicCampaignSchema>

export const NextPageSchema = Type.Object(
  {
    after: Type.String({
      description:
        'A string token that serves as the paging cursor, indicating the position after the last successfully read resource.',
      examples: [null],
    }),
    link: Type.Optional(
      Type.String({
        description: 'A string URL that provides a link to the next page of results.',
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
        'A string token used to identify the position before the current page in the paginated results.',
      examples: [null],
    }),
    link: Type.Optional(
      Type.String({
        description: 'A URL string that provides a link to the previous page of results.',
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

export const PublicCampaignAssetSchema = Type.Object(
  {
    id: Type.String({
      description: 'The unique identifier for the campaign asset, represented as a string.',
      examples: [null],
    }),
    metrics: Type.Optional(
      Type.Record(Type.String(), Type.Number({ examples: [null] }), {
        description:
          'A collection of performance metrics for the campaign asset, represented as a map where each key is a metric name and each value is a number.',
        examples: [null],
      }),
    ),
    name: Type.Optional(
      Type.String({
        description: 'The name of the campaign asset, represented as a string.',
        examples: [null],
      }),
    ),
  },
  { ref: 'PublicCampaignAsset', examples: [null] },
)

export type PublicCampaignAsset = Static<typeof PublicCampaignAssetSchema>

export const CollectionResponsePublicCampaignAssetSchema = Type.Object(
  {
    paging: Type.Optional(PagingSchema),
    results: Type.Array(PublicCampaignAssetSchema, {
      description:
        'An array of PublicCampaignAsset objects, each representing an individual campaign asset.',
      examples: [null],
    }),
  },
  { ref: 'CollectionResponsePublicCampaignAsset', examples: [null] },
)

export type CollectionResponsePublicCampaignAsset = Static<
  typeof CollectionResponsePublicCampaignAssetSchema
>

export const PublicCampaignWithAssetsSchema = Type.Object(
  {
    assets: Type.Record(Type.String(), CollectionResponsePublicCampaignAssetSchema, {
      description:
        'A map of asset types to their respective collections of campaign assets, represented by CollectionResponsePublicCampaignAsset objects.',
      examples: [null],
    }),
    businessUnits: Type.Array(PublicBusinessUnitSchema, {
      description:
        'An array of business units associated with the campaign, each represented by a PublicBusinessUnit object.',
      examples: [null],
    }),
    createdAt: Type.String({
      format: 'date-time',
      description: 'The date and time when the campaign was created, in ISO 8601 format.',
      examples: [null],
    }),
    id: Type.String({
      description: 'The unique identifier for the campaign, represented as a string.',
      examples: [null],
    }),
    properties: Type.Record(Type.String(), Type.String({ examples: [null] }), {
      description: 'A map of custom property names to their values, where each value is a string.',
      examples: [null],
    }),
    updatedAt: Type.String({
      format: 'date-time',
      description: 'The date and time when the campaign was last updated, in ISO 8601 format.',
      examples: [null],
    }),
  },
  { ref: 'PublicCampaignWithAssets', examples: [null] },
)

export type PublicCampaignWithAssets = Static<typeof PublicCampaignWithAssetsSchema>

export const BatchResponsePublicCampaignWithAssetsSchema = Type.Object(
  {
    completedAt: Type.String({
      format: 'date-time',
      description: 'The date and time when the batch operation was completed, in ISO 8601 format.',
      examples: [null],
    }),
    links: Type.Optional(
      Type.Record(Type.String(), Type.String({ examples: [null] }), {
        description:
          'A map of link names to associated URIs, providing additional resources or documentation related to the batch operation.',
        examples: [null],
      }),
    ),
    requestedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The date and time when the batch operation was requested, in ISO 8601 format.',
        examples: [null],
      }),
    ),
    results: Type.Array(PublicCampaignWithAssetsSchema, {
      description:
        'An array of PublicCampaignWithAssets objects, representing the campaigns involved in the batch operation.',
      examples: [null],
    }),
    startedAt: Type.String({
      format: 'date-time',
      description: 'The date and time when the batch operation started, in ISO 8601 format.',
      examples: [null],
    }),
    status: Type.Union(
      [
        Type.Literal('CANCELED'),
        Type.Literal('COMPLETE'),
        Type.Literal('PENDING'),
        Type.Literal('PROCESSING'),
      ],
      {
        description:
          "The current status of the batch operation. Valid values include 'PENDING', 'PROCESSING', 'CANCELED', and 'COMPLETE'.",
        examples: [null],
      },
    ),
  },
  { ref: 'BatchResponsePublicCampaignWithAssets', examples: [null] },
)

export type BatchResponsePublicCampaignWithAssets = Static<
  typeof BatchResponsePublicCampaignWithAssetsSchema
>

export const ErrorDetailSchema = Type.Object(
  {
    code: Type.Optional(
      Type.String({
        description: 'The status code associated with the error detail. This is a string.',
        examples: [null],
      }),
    ),
    context: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Array(Type.String({ examples: [null] }), { examples: [null] }),
        {
          description:
            'Context about the error condition, provided as an object where each key is a context name and the value is an array of strings providing additional information.',
          examples: ['{missingScopes=[scope1, scope2]}'],
        },
      ),
    ),
    in: Type.Optional(
      Type.String({
        description:
          'The name of the field or parameter in which the error was found. This is a string.',
        examples: [null],
      }),
    ),
    message: Type.String({
      description:
        'A human readable message describing the error along with remediation steps where appropriate. This is a string.',
      examples: [null],
    }),
    subCategory: Type.Optional(
      Type.String({
        description:
          'A specific category that contains more specific detail about the error. This is a string.',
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

export const StandardErrorSchema = Type.Object(
  {
    category: Type.String({
      description: 'A string categorizing the type of error.',
      examples: [null],
    }),
    context: Type.Record(
      Type.String(),
      Type.Array(Type.String({ examples: [null] }), { examples: [null] }),
      {
        description:
          'An object containing additional context about the error, with keys as context names and values as arrays of strings.',
        examples: [null],
      },
    ),
    errors: Type.Array(ErrorDetailSchema, {
      description: 'An array of ErrorDetail objects providing further information about the error.',
      examples: [null],
    }),
    id: Type.Optional(
      Type.String({
        description: 'A string representing a unique identifier for the error.',
        examples: [null],
      }),
    ),
    links: Type.Record(Type.String(), Type.String({ examples: [null] }), {
      description:
        'An object mapping link names to associated URIs that contain documentation or remediation steps related to the error.',
      examples: [null],
    }),
    message: Type.String({
      description: 'A string containing a human-readable message describing the error.',
      examples: [null],
    }),
    status: Type.String({
      description: 'A string indicating the status of the error.',
      examples: [null],
    }),
    subCategory: Type.Optional(
      Type.Object(
        {},
        {
          description: 'An object providing more specific categorization of the error.',
          examples: [null],
        },
      ),
    ),
  },
  { ref: 'StandardError', description: 'Ye olde error', examples: [null] },
)

export type StandardError = Static<typeof StandardErrorSchema>

export const BatchResponsePublicCampaignWithAssetsWithErrorsSchema = Type.Object(
  {
    completedAt: Type.String({
      format: 'date-time',
      description: 'The date and time when the batch operation was completed, in ISO 8601 format.',
      examples: [null],
    }),
    errors: Type.Optional(
      Type.Array(StandardErrorSchema, {
        description:
          'An array of errors that occurred during the batch operation, each described by a standard error object.',
        examples: [null],
      }),
    ),
    links: Type.Optional(
      Type.Record(Type.String(), Type.String({ examples: [null] }), {
        description:
          'A map of link names to associated URIs that provide additional information about the batch operation.',
        examples: [null],
      }),
    ),
    numErrors: Type.Optional(
      Type.Integer({
        description: 'The number of errors that occurred during the batch operation.',
        examples: [null],
      }),
    ),
    requestedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The date and time when the batch operation was requested, in ISO 8601 format.',
        examples: [null],
      }),
    ),
    results: Type.Array(PublicCampaignWithAssetsSchema, {
      description:
        'An array of campaigns with their associated assets that were processed in the batch operation.',
      examples: [null],
    }),
    startedAt: Type.String({
      format: 'date-time',
      description: 'The date and time when the batch operation started, in ISO 8601 format.',
      examples: [null],
    }),
    status: Type.Union(
      [
        Type.Literal('CANCELED'),
        Type.Literal('COMPLETE'),
        Type.Literal('PENDING'),
        Type.Literal('PROCESSING'),
      ],
      {
        description:
          "The current status of the batch operation. Valid values include 'PENDING', 'PROCESSING', 'CANCELED', and 'COMPLETE'.",
        examples: [null],
      },
    ),
  },
  { ref: 'BatchResponsePublicCampaignWithAssetsWithErrors', examples: [null] },
)

export type BatchResponsePublicCampaignWithAssetsWithErrors = Static<
  typeof BatchResponsePublicCampaignWithAssetsWithErrorsSchema
>

export const BatchResponsePublicCampaignWithErrorsSchema = Type.Object(
  {
    completedAt: Type.String({
      format: 'date-time',
      description: 'The date and time when the batch operation was completed, in ISO 8601 format.',
      examples: [null],
    }),
    errors: Type.Optional(
      Type.Array(StandardErrorSchema, {
        description:
          'An array of standard error objects detailing any errors that occurred during the batch operation.',
        examples: [null],
      }),
    ),
    links: Type.Optional(
      Type.Record(Type.String(), Type.String({ examples: [null] }), {
        description:
          'A map of link names to associated URIs, providing additional information or actions related to the batch operation.',
        examples: [null],
      }),
    ),
    numErrors: Type.Optional(
      Type.Integer({
        description: 'The number of errors encountered during the batch operation.',
        examples: [null],
      }),
    ),
    requestedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The date and time when the batch operation was requested, in ISO 8601 format.',
        examples: [null],
      }),
    ),
    results: Type.Array(PublicCampaignSchema, {
      description:
        'An array of public campaign objects representing the results of the batch operation.',
      examples: [null],
    }),
    startedAt: Type.String({
      format: 'date-time',
      description: 'The date and time when the batch operation started, in ISO 8601 format.',
      examples: [null],
    }),
    status: Type.Union(
      [
        Type.Literal('CANCELED'),
        Type.Literal('COMPLETE'),
        Type.Literal('PENDING'),
        Type.Literal('PROCESSING'),
      ],
      {
        description:
          "The current status of the batch operation. Valid values include 'PENDING', 'PROCESSING', 'CANCELED', and 'COMPLETE'.",
        examples: [null],
      },
    ),
  },
  { ref: 'BatchResponsePublicCampaignWithErrors', examples: [null] },
)

export type BatchResponsePublicCampaignWithErrors = Static<
  typeof BatchResponsePublicCampaignWithErrorsSchema
>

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

export const ContactReferenceSchema = Type.Object(
  {
    id: Type.String({
      description: 'The unique identifier for the contact reference, represented as a string.',
      examples: [null],
    }),
  },
  { ref: 'ContactReference', examples: [null] },
)

export type ContactReference = Static<typeof ContactReferenceSchema>

export const CollectionResponseContactReferenceForwardPagingSchema = Type.Object(
  {
    paging: Type.Optional(ForwardPagingSchema),
    results: Type.Array(ContactReferenceSchema, {
      description:
        'An array of contact references, each representing a contact associated with the campaign. Each item in the array is a ContactReference object.',
      examples: [null],
    }),
  },
  { ref: 'CollectionResponseContactReferenceForwardPaging', examples: [null] },
)

export type CollectionResponseContactReferenceForwardPaging = Static<
  typeof CollectionResponseContactReferenceForwardPagingSchema
>

export const CollectionResponsePublicCampaignAssetForwardPagingSchema = Type.Object(
  {
    paging: Type.Optional(ForwardPagingSchema),
    results: Type.Array(PublicCampaignAssetSchema, {
      description: 'An array of PublicCampaignAsset objects, each representing a campaign asset.',
      examples: [null],
    }),
  },
  { ref: 'CollectionResponsePublicCampaignAssetForwardPaging', examples: [null] },
)

export type CollectionResponsePublicCampaignAssetForwardPaging = Static<
  typeof CollectionResponsePublicCampaignAssetForwardPagingSchema
>

export const CollectionResponseStringNoPagingSchema = Type.Object(
  {
    results: Type.Array(Type.String({ examples: [null] }), {
      description:
        'An array of strings representing the collection of results returned by the API. Each item in the array is a string.',
      examples: [null],
    }),
  },
  { ref: 'CollectionResponseStringNoPaging', examples: [null] },
)

export type CollectionResponseStringNoPaging = Static<typeof CollectionResponseStringNoPagingSchema>

export const CollectionResponseWithTotalPublicCampaignSchema = Type.Object(
  {
    paging: Type.Optional(PagingSchema),
    results: Type.Array(PublicCampaignSchema, {
      description:
        'An array of PublicCampaign objects, each representing a campaign with its associated details.',
      examples: [null],
    }),
    total: Type.Integer({
      description: 'An integer representing the total number of campaigns available.',
      examples: [null],
    }),
  },
  { ref: 'CollectionResponseWithTotalPublicCampaign', examples: [null] },
)

export type CollectionResponseWithTotalPublicCampaign = Static<
  typeof CollectionResponseWithTotalPublicCampaignSchema
>

export const ErrorSchema = Type.Object(
  {
    category: Type.String({
      description: 'The error category, represented as a string.',
      examples: [null],
    }),
    context: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Array(Type.String({ examples: [null] }), { examples: [null] }),
        {
          description:
            'An object providing context about the error condition, where each key is a string and each value is an array of strings.',
          examples: ['{invalidPropertyName=[propertyValue], missingScopes=[scope1, scope2]}'],
        },
      ),
    ),
    correlationId: Type.String({
      format: 'uuid',
      description:
        'A unique identifier for the request, formatted as a UUID. This should be included with any error reports or support tickets.',
      examples: ['aeb5f871-7f07-4993-9211-075dc63e7cbf'],
    }),
    errors: Type.Optional(
      Type.Array(ErrorDetailSchema, {
        description:
          'An array providing further information about the error, with each item being an ErrorDetail object.',
        examples: [null],
      }),
    ),
    links: Type.Optional(
      Type.Record(Type.String(), Type.String({ examples: [null] }), {
        description:
          'A map of link names to associated URIs containing documentation about the error or recommended remediation steps, represented as an object with string values.',
        examples: [null],
      }),
    ),
    message: Type.String({
      description:
        'A human readable message describing the error along with remediation steps where appropriate. It is a string.',
      examples: ['An error occurred'],
    }),
    subCategory: Type.Optional(
      Type.String({
        description:
          'A specific category that contains more specific detail about the error, represented as a string.',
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

export const MetricsCountersSchema = Type.Object(
  {
    influencedContacts: Type.Integer({
      description:
        'The number of contacts that were influenced by the campaign. This is an integer value.',
      examples: [null],
    }),
    newContactsFirstTouch: Type.Integer({
      description:
        'The number of new contacts that had their first interaction with the campaign. This is an integer value.',
      examples: [null],
    }),
    newContactsLastTouch: Type.Integer({
      description:
        'The number of new contacts that had their last interaction with the campaign. This is an integer value.',
      examples: [null],
    }),
    sessions: Type.Integer({
      description: 'The number of sessions associated with the campaign. This is an integer value.',
      examples: [null],
    }),
  },
  { ref: 'MetricsCounters', examples: [null] },
)

export type MetricsCounters = Static<typeof MetricsCountersSchema>

export const PublicBudgetItemSchema = Type.Object(
  {
    amount: Type.Number({
      description: 'The financial amount allocated to this budget item, represented as a number.',
      examples: [null],
    }),
    createdAt: Type.Integer({
      description: 'A Unix timestamp in milliseconds indicating when this budget item was created.',
      examples: [null],
    }),
    description: Type.Optional(
      Type.String({
        description: 'A description of the budget item, represented as a string.',
        examples: [null],
      }),
    ),
    id: Type.String({
      description: 'The unique identifier for this budget item, represented as a string.',
      examples: [null],
    }),
    name: Type.String({
      description: 'The name of the budget item, represented as a string.',
      examples: [null],
    }),
    order: Type.Integer({
      description:
        'An integer representing the order or sequence of this budget item within the campaign.',
      examples: [null],
    }),
    updatedAt: Type.Integer({
      description:
        'A Unix timestamp in milliseconds indicating when this budget item was last updated.',
      examples: [null],
    }),
  },
  { ref: 'PublicBudgetItem', examples: [null] },
)

export type PublicBudgetItem = Static<typeof PublicBudgetItemSchema>

export const PublicBudgetItemInputSchema = Type.Object(
  {
    amount: Type.Number({
      description: 'The monetary value of the budget item, represented as a number.',
      examples: [null],
    }),
    description: Type.Optional(
      Type.String({
        description: 'A string providing additional details about the budget item.',
        examples: [null],
      }),
    ),
    name: Type.String({
      description: 'The name of the budget item. It is a string that identifies the budget item.',
      examples: [null],
    }),
    order: Type.Integer({
      description: 'An integer indicating the order or sequence of the budget item.',
      examples: [null],
    }),
  },
  { ref: 'PublicBudgetItemInput', examples: [null] },
)

export type PublicBudgetItemInput = Static<typeof PublicBudgetItemInputSchema>

export const PublicSpendItemSchema = Type.Object(
  {
    amount: Type.Number({
      description: 'The financial amount associated with the spend item, represented as a number.',
      examples: [null],
    }),
    createdAt: Type.Integer({
      description: 'A Unix timestamp in milliseconds indicating when the spend item was created.',
      examples: [null],
    }),
    description: Type.Optional(
      Type.String({
        description: 'A string providing additional details about the spend item.',
        examples: [null],
      }),
    ),
    id: Type.String({
      description: 'The unique identifier for the spend item, represented as a string.',
      examples: [null],
    }),
    name: Type.String({
      description: 'The name of the spend item, represented as a string.',
      examples: [null],
    }),
    order: Type.Integer({
      description: 'An integer indicating the order or sequence of the spend item.',
      examples: [null],
    }),
    updatedAt: Type.Integer({
      description:
        'A Unix timestamp in milliseconds indicating when the spend item was last updated.',
      examples: [null],
    }),
  },
  { ref: 'PublicSpendItem', examples: [null] },
)

export type PublicSpendItem = Static<typeof PublicSpendItemSchema>

export const PublicBudgetTotalsSchema = Type.Object(
  {
    budgetItems: Type.Array(PublicBudgetItemSchema, {
      description:
        'An array of budget items associated with the campaign, each represented by a PublicBudgetItem object.',
      examples: [null],
    }),
    budgetTotal: Type.Optional(
      Type.Number({
        description:
          'The total amount of the budget allocated for the campaign, expressed as a number.',
        examples: [null],
      }),
    ),
    currencyCode: Type.Union(
      [
        Type.Literal('AED'),
        Type.Literal('AFN'),
        Type.Literal('ALL'),
        Type.Literal('AMD'),
        Type.Literal('ANG'),
        Type.Literal('AOA'),
        Type.Literal('ARS'),
        Type.Literal('AUD'),
        Type.Literal('AWG'),
        Type.Literal('AZN'),
        Type.Literal('BAM'),
        Type.Literal('BBD'),
        Type.Literal('BDT'),
        Type.Literal('BGN'),
        Type.Literal('BHD'),
        Type.Literal('BIF'),
        Type.Literal('BMD'),
        Type.Literal('BND'),
        Type.Literal('BOB'),
        Type.Literal('BOV'),
        Type.Literal('BRL'),
        Type.Literal('BSD'),
        Type.Literal('BTN'),
        Type.Literal('BWP'),
        Type.Literal('BYN'),
        Type.Literal('BZD'),
        Type.Literal('CAD'),
        Type.Literal('CDF'),
        Type.Literal('CHE'),
        Type.Literal('CHF'),
        Type.Literal('CHW'),
        Type.Literal('CLF'),
        Type.Literal('CLP'),
        Type.Literal('CNY'),
        Type.Literal('COP'),
        Type.Literal('COU'),
        Type.Literal('CRC'),
        Type.Literal('CUC'),
        Type.Literal('CUP'),
        Type.Literal('CVE'),
        Type.Literal('CZK'),
        Type.Literal('DJF'),
        Type.Literal('DKK'),
        Type.Literal('DOP'),
        Type.Literal('DZD'),
        Type.Literal('EGP'),
        Type.Literal('ERN'),
        Type.Literal('ETB'),
        Type.Literal('EUR'),
        Type.Literal('FJD'),
        Type.Literal('FKP'),
        Type.Literal('GBP'),
        Type.Literal('GEL'),
        Type.Literal('GHS'),
        Type.Literal('GIP'),
        Type.Literal('GMD'),
        Type.Literal('GNF'),
        Type.Literal('GTQ'),
        Type.Literal('GYD'),
        Type.Literal('HKD'),
        Type.Literal('HNL'),
        Type.Literal('HRK'),
        Type.Literal('HTG'),
        Type.Literal('HUF'),
        Type.Literal('IDR'),
        Type.Literal('ILS'),
        Type.Literal('INR'),
        Type.Literal('IQD'),
        Type.Literal('IRR'),
        Type.Literal('ISK'),
        Type.Literal('JMD'),
        Type.Literal('JOD'),
        Type.Literal('JPY'),
        Type.Literal('KES'),
        Type.Literal('KGS'),
        Type.Literal('KHR'),
        Type.Literal('KMF'),
        Type.Literal('KPW'),
        Type.Literal('KRW'),
        Type.Literal('KWD'),
        Type.Literal('KYD'),
        Type.Literal('KZT'),
        Type.Literal('LAK'),
        Type.Literal('LBP'),
        Type.Literal('LKR'),
        Type.Literal('LRD'),
        Type.Literal('LSL'),
        Type.Literal('LYD'),
        Type.Literal('MAD'),
        Type.Literal('MDL'),
        Type.Literal('MGA'),
        Type.Literal('MKD'),
        Type.Literal('MMK'),
        Type.Literal('MNT'),
        Type.Literal('MOP'),
        Type.Literal('MRU'),
        Type.Literal('MUR'),
        Type.Literal('MVR'),
        Type.Literal('MWK'),
        Type.Literal('MXN'),
        Type.Literal('MXV'),
        Type.Literal('MYR'),
        Type.Literal('MZN'),
        Type.Literal('NAD'),
        Type.Literal('NGN'),
        Type.Literal('NIO'),
        Type.Literal('NOK'),
        Type.Literal('NPR'),
        Type.Literal('NZD'),
        Type.Literal('OMR'),
        Type.Literal('PAB'),
        Type.Literal('PEN'),
        Type.Literal('PGK'),
        Type.Literal('PHP'),
        Type.Literal('PKR'),
        Type.Literal('PLN'),
        Type.Literal('PYG'),
        Type.Literal('QAR'),
        Type.Literal('RON'),
        Type.Literal('RSD'),
        Type.Literal('RUB'),
        Type.Literal('RWF'),
        Type.Literal('SAR'),
        Type.Literal('SBD'),
        Type.Literal('SCR'),
        Type.Literal('SDG'),
        Type.Literal('SEK'),
        Type.Literal('SGD'),
        Type.Literal('SHP'),
        Type.Literal('SLL'),
        Type.Literal('SOS'),
        Type.Literal('SRD'),
        Type.Literal('SSP'),
        Type.Literal('STN'),
        Type.Literal('SVC'),
        Type.Literal('SYP'),
        Type.Literal('SZL'),
        Type.Literal('THB'),
        Type.Literal('TJS'),
        Type.Literal('TMT'),
        Type.Literal('TND'),
        Type.Literal('TOP'),
        Type.Literal('TRY'),
        Type.Literal('TTD'),
        Type.Literal('TWD'),
        Type.Literal('TZS'),
        Type.Literal('UAH'),
        Type.Literal('UGX'),
        Type.Literal('USD'),
        Type.Literal('USN'),
        Type.Literal('UYI'),
        Type.Literal('UYU'),
        Type.Literal('UZS'),
        Type.Literal('VEF'),
        Type.Literal('VND'),
        Type.Literal('VUV'),
        Type.Literal('WST'),
        Type.Literal('XAF'),
        Type.Literal('XAG'),
        Type.Literal('XAU'),
        Type.Literal('XBA'),
        Type.Literal('XBB'),
        Type.Literal('XBC'),
        Type.Literal('XBD'),
        Type.Literal('XCD'),
        Type.Literal('XDR'),
        Type.Literal('XOF'),
        Type.Literal('XPD'),
        Type.Literal('XPF'),
        Type.Literal('XPT'),
        Type.Literal('XSU'),
        Type.Literal('XUA'),
        Type.Literal('YER'),
        Type.Literal('ZAR'),
        Type.Literal('ZMW'),
        Type.Literal('ZWL'),
      ],
      {
        description:
          "The currency code used for the budget and spending amounts, represented as a string. Valid values include standard currency codes such as 'USD', 'EUR', 'JPY', etc.",
        examples: [null],
      },
    ),
    remainingBudget: Type.Optional(
      Type.Number({
        description:
          'The remaining budget available for the campaign, calculated as the difference between the budgetTotal and spendTotal, expressed as a number.',
        examples: [null],
      }),
    ),
    spendItems: Type.Array(PublicSpendItemSchema, {
      description:
        'An array of spend items associated with the campaign, each represented by a PublicSpendItem object.',
      examples: [null],
    }),
    spendTotal: Type.Optional(
      Type.Number({
        description: 'The total amount spent in the campaign, expressed as a number.',
        examples: [null],
      }),
    ),
  },
  { ref: 'PublicBudgetTotals', examples: [null] },
)

export type PublicBudgetTotals = Static<typeof PublicBudgetTotalsSchema>

export const PublicCampaignCloneInputSchema = Type.Object(
  {
    assetsToClone: Type.Record(
      Type.String(),
      Type.Array(Type.String({ examples: [null] }), { examples: [null] }),
      {
        description:
          'A map of asset types to be cloned, where each key is an asset type and the value is an array of asset identifiers. It is an object.',
        examples: [null],
      },
    ),
    audience: Type.Optional(
      Type.String({
        description: 'The target audience for the cloned campaign. It is a string.',
        examples: [null],
      }),
    ),
    currencyCode: Type.Optional(
      Type.String({
        description:
          "The currency code for the cloned campaign's budget. It is a string. This value is optional.",
        examples: [null],
      }),
    ),
    endDate: Type.Optional(
      Type.String({
        description:
          'The end date for the cloned campaign. It is a string in ISO 8601 format (YYYY-MM-DD).  If omitted, this will match the start date of the source campaign.',
        examples: [null],
      }),
    ),
    name: Type.String({
      description:
        'The name for the new cloned campaign. It is a string. The name needs to be unique compared to other campaigns in the portal.',
      examples: [null],
    }),
    notes: Type.Optional(
      Type.String({
        description:
          'Additional notes or comments about the cloned campaign. It is a string. This value is optional.',
        examples: [null],
      }),
    ),
    shouldCloneDraftNodes: Type.Boolean({
      description:
        'A boolean indicating whether draft nodes should be cloned. By default this is true.',
      examples: [null],
    }),
    shouldCloneEdges: Type.Boolean({
      description: 'A boolean indicating whether edges should be cloned. By default this is true.',
      examples: [null],
    }),
    shouldCloneStickyNotes: Type.Boolean({
      description:
        'A boolean indicating whether sticky notes should be cloned. By default this is true.',
      examples: [null],
    }),
    shouldCloneTasks: Type.Boolean({
      description: 'A boolean indicating whether tasks should be cloned. By default this is true.',
      examples: [null],
    }),
    shouldCloneTrackingUrls: Type.Boolean({
      description:
        'A boolean indicating whether tracking URLs should be cloned. By default this is true.',
      examples: [null],
    }),
    sourceCampaignGuid: Type.String({
      description: 'The unique identifier of the campaign to be cloned. It is a string.',
      examples: [null],
    }),
    startDate: Type.Optional(
      Type.String({
        description:
          'The start date for the cloned campaign. It is a string in ISO 8601 format (YYYY-MM-DD). If omitted, this will match the start date of the source campaign.',
        examples: [null],
      }),
    ),
  },
  { ref: 'PublicCampaignCloneInput', examples: [null] },
)

export type PublicCampaignCloneInput = Static<typeof PublicCampaignCloneInputSchema>

export const PublicCampaignCloneResponseSchema = Type.Object(
  {
    campaignGuid: Type.String({
      description: 'The unique identifier for the newly cloned campaign.',
      examples: [null],
    }),
    status: Type.Union(
      [
        Type.Literal('COMPLETE'),
        Type.Literal('FAILED'),
        Type.Literal('PARTIAL_FAILURE'),
        Type.Literal('PENDING'),
      ],
      {
        description:
          "The status of the cloning operation. Valid values include 'PENDING', 'COMPLETE', 'FAILED', and 'PARTIAL_FAILURE'.",
        examples: [null],
      },
    ),
  },
  { ref: 'PublicCampaignCloneResponse', examples: [null] },
)

export type PublicCampaignCloneResponse = Static<typeof PublicCampaignCloneResponseSchema>

export const PublicSpendItemInputSchema = Type.Object(
  {
    amount: Type.Number({
      description: 'The monetary value of the spend item, represented as a number.',
      examples: [null],
    }),
    description: Type.Optional(
      Type.String({
        description: 'A string providing additional details or context about the spend item.',
        examples: [null],
      }),
    ),
    name: Type.String({
      description: 'The name of the spend item, represented as a string.',
      examples: [null],
    }),
    order: Type.Integer({
      description: 'An integer indicating the order or sequence of the spend item within a list.',
      examples: [null],
    }),
  },
  { ref: 'PublicSpendItemInput', examples: [null] },
)

export type PublicSpendItemInput = Static<typeof PublicSpendItemInputSchema>

export const RevenueAttributionAggregateSchema = Type.Object(
  {
    contactsNumber: Type.Optional(
      Type.Integer({
        description: 'An integer representing the number of contacts associated with the campaign.',
        examples: [null],
      }),
    ),
    currencyCode: Type.Optional(
      Type.Union(
        [
          Type.Literal('AED'),
          Type.Literal('AFN'),
          Type.Literal('ALL'),
          Type.Literal('AMD'),
          Type.Literal('ANG'),
          Type.Literal('AOA'),
          Type.Literal('ARS'),
          Type.Literal('AUD'),
          Type.Literal('AWG'),
          Type.Literal('AZN'),
          Type.Literal('BAM'),
          Type.Literal('BBD'),
          Type.Literal('BDT'),
          Type.Literal('BGN'),
          Type.Literal('BHD'),
          Type.Literal('BIF'),
          Type.Literal('BMD'),
          Type.Literal('BND'),
          Type.Literal('BOB'),
          Type.Literal('BOV'),
          Type.Literal('BRL'),
          Type.Literal('BSD'),
          Type.Literal('BTN'),
          Type.Literal('BWP'),
          Type.Literal('BYN'),
          Type.Literal('BZD'),
          Type.Literal('CAD'),
          Type.Literal('CDF'),
          Type.Literal('CHE'),
          Type.Literal('CHF'),
          Type.Literal('CHW'),
          Type.Literal('CLF'),
          Type.Literal('CLP'),
          Type.Literal('CNY'),
          Type.Literal('COP'),
          Type.Literal('COU'),
          Type.Literal('CRC'),
          Type.Literal('CUC'),
          Type.Literal('CUP'),
          Type.Literal('CVE'),
          Type.Literal('CZK'),
          Type.Literal('DJF'),
          Type.Literal('DKK'),
          Type.Literal('DOP'),
          Type.Literal('DZD'),
          Type.Literal('EGP'),
          Type.Literal('ERN'),
          Type.Literal('ETB'),
          Type.Literal('EUR'),
          Type.Literal('FJD'),
          Type.Literal('FKP'),
          Type.Literal('GBP'),
          Type.Literal('GEL'),
          Type.Literal('GHS'),
          Type.Literal('GIP'),
          Type.Literal('GMD'),
          Type.Literal('GNF'),
          Type.Literal('GTQ'),
          Type.Literal('GYD'),
          Type.Literal('HKD'),
          Type.Literal('HNL'),
          Type.Literal('HRK'),
          Type.Literal('HTG'),
          Type.Literal('HUF'),
          Type.Literal('IDR'),
          Type.Literal('ILS'),
          Type.Literal('INR'),
          Type.Literal('IQD'),
          Type.Literal('IRR'),
          Type.Literal('ISK'),
          Type.Literal('JMD'),
          Type.Literal('JOD'),
          Type.Literal('JPY'),
          Type.Literal('KES'),
          Type.Literal('KGS'),
          Type.Literal('KHR'),
          Type.Literal('KMF'),
          Type.Literal('KPW'),
          Type.Literal('KRW'),
          Type.Literal('KWD'),
          Type.Literal('KYD'),
          Type.Literal('KZT'),
          Type.Literal('LAK'),
          Type.Literal('LBP'),
          Type.Literal('LKR'),
          Type.Literal('LRD'),
          Type.Literal('LSL'),
          Type.Literal('LYD'),
          Type.Literal('MAD'),
          Type.Literal('MDL'),
          Type.Literal('MGA'),
          Type.Literal('MKD'),
          Type.Literal('MMK'),
          Type.Literal('MNT'),
          Type.Literal('MOP'),
          Type.Literal('MRU'),
          Type.Literal('MUR'),
          Type.Literal('MVR'),
          Type.Literal('MWK'),
          Type.Literal('MXN'),
          Type.Literal('MXV'),
          Type.Literal('MYR'),
          Type.Literal('MZN'),
          Type.Literal('NAD'),
          Type.Literal('NGN'),
          Type.Literal('NIO'),
          Type.Literal('NOK'),
          Type.Literal('NPR'),
          Type.Literal('NZD'),
          Type.Literal('OMR'),
          Type.Literal('PAB'),
          Type.Literal('PEN'),
          Type.Literal('PGK'),
          Type.Literal('PHP'),
          Type.Literal('PKR'),
          Type.Literal('PLN'),
          Type.Literal('PYG'),
          Type.Literal('QAR'),
          Type.Literal('RON'),
          Type.Literal('RSD'),
          Type.Literal('RUB'),
          Type.Literal('RWF'),
          Type.Literal('SAR'),
          Type.Literal('SBD'),
          Type.Literal('SCR'),
          Type.Literal('SDG'),
          Type.Literal('SEK'),
          Type.Literal('SGD'),
          Type.Literal('SHP'),
          Type.Literal('SLL'),
          Type.Literal('SOS'),
          Type.Literal('SRD'),
          Type.Literal('SSP'),
          Type.Literal('STN'),
          Type.Literal('SVC'),
          Type.Literal('SYP'),
          Type.Literal('SZL'),
          Type.Literal('THB'),
          Type.Literal('TJS'),
          Type.Literal('TMT'),
          Type.Literal('TND'),
          Type.Literal('TOP'),
          Type.Literal('TRY'),
          Type.Literal('TTD'),
          Type.Literal('TWD'),
          Type.Literal('TZS'),
          Type.Literal('UAH'),
          Type.Literal('UGX'),
          Type.Literal('USD'),
          Type.Literal('USN'),
          Type.Literal('UYI'),
          Type.Literal('UYU'),
          Type.Literal('UZS'),
          Type.Literal('VEF'),
          Type.Literal('VND'),
          Type.Literal('VUV'),
          Type.Literal('WST'),
          Type.Literal('XAF'),
          Type.Literal('XAG'),
          Type.Literal('XAU'),
          Type.Literal('XBA'),
          Type.Literal('XBB'),
          Type.Literal('XBC'),
          Type.Literal('XBD'),
          Type.Literal('XCD'),
          Type.Literal('XDR'),
          Type.Literal('XOF'),
          Type.Literal('XPD'),
          Type.Literal('XPF'),
          Type.Literal('XPT'),
          Type.Literal('XSU'),
          Type.Literal('XUA'),
          Type.Literal('YER'),
          Type.Literal('ZAR'),
          Type.Literal('ZMW'),
          Type.Literal('ZWL'),
        ],
        {
          description:
            "A string representing the currency code for the financial amounts, following ISO 4217 standards. Valid values include currency codes like 'USD', 'EUR', 'JPY', etc.",
          examples: [null],
        },
      ),
    ),
    dealAmount: Type.Optional(
      Type.Number({
        description:
          'A number representing the total amount from deals associated with the campaign.',
        examples: [null],
      }),
    ),
    dealsNumber: Type.Optional(
      Type.Integer({
        description: 'An integer indicating the number of deals associated with the campaign.',
        examples: [null],
      }),
    ),
    revenueAmount: Type.Optional(
      Type.Number({
        description: 'A number indicating the total revenue amount attributed to the campaign.',
        examples: [null],
      }),
    ),
  },
  { ref: 'RevenueAttributionAggregate', examples: [null] },
)

export type RevenueAttributionAggregate = Static<typeof RevenueAttributionAggregateSchema>

export const DeveloperHapikeySecurityScheme = { type: 'apiKey', name: 'hapikey', in: 'query' }
export const Oauth2SecurityScheme = {
  type: 'oauth2',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://app.hubspot.com/oauth/authorize',
      tokenUrl: 'https://api.hubapi.com/oauth/v1/token',
      scopes: {
        'marketing.campaigns.read': '',
        'marketing.campaigns.revenue.full.read': '',
        'marketing.campaigns.revenue.lite.read': '',
        'marketing.campaigns.revenue.read': '',
        'marketing.campaigns.write': '',
      },
    },
  },
  'x-hubspot-app-availability': {
    'marketing.campaigns.read': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'marketing.campaigns.revenue.full.read': { user: ['public', 'private'], developer: false },
    'marketing.campaigns.revenue.lite.read': { user: ['public', 'private'], developer: false },
    'marketing.campaigns.revenue.read': { portal: ['public', 'private'], developer: false },
    'marketing.campaigns.write': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
  },
}

export const ErrorResponse = {
  description: 'An error occurred.',
  content: { '*/*': { schema: resolver(toStandardSchemaV1(ErrorSchema)), example: null } },
}
