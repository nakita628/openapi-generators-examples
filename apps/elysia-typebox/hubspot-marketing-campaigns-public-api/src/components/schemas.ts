import { t } from 'elysia'

export const PublicCampaignBatchUpdateItemSchema = t.Object(
  {
    id: t.String({
      example: null,
      description: 'The unique identifier for the campaign to be updated. It is a string.',
    }),
    properties: t.Record(t.String(), t.String({ example: null }), {
      example: null,
      description:
        'An object containing key-value pairs of the campaign properties to be updated. Each key is a property name, and each value is the new value for that property, represented as a string.',
    }),
  },
  { example: null },
)

export const BatchInputPublicCampaignBatchUpdateItemSchema = t.Object(
  {
    inputs: t.Array(PublicCampaignBatchUpdateItemSchema, {
      example: null,
      description:
        'An array of PublicCampaignBatchUpdateItem objects, each containing the details required to update a specific campaign.',
    }),
  },
  { example: null },
)

export const PublicCampaignDeleteInputSchema = t.Object(
  {
    id: t.String({
      example: null,
      description: 'The unique identifier of the campaign to be deleted. It is a string.',
    }),
  },
  { example: null },
)

export const BatchInputPublicCampaignDeleteInputSchema = t.Object(
  {
    inputs: t.Array(PublicCampaignDeleteInputSchema, {
      example: null,
      description:
        "An array of PublicCampaignDeleteInput objects, each representing a campaign to be deleted. Each object must include the campaign's unique identifier.",
    }),
  },
  { example: null },
)

export const PublicCampaignInputSchema = t.Object(
  {
    properties: t.Record(t.String(), t.String({ example: null }), {
      example: null,
      description:
        "An object containing key-value pairs where each key is a property name and each value is a string representing the property's value. This object holds the various attributes of the campaign.",
    }),
  },
  { example: null },
)

export const BatchInputPublicCampaignInputSchema = t.Object(
  {
    inputs: t.Array(PublicCampaignInputSchema, {
      example: null,
      description:
        'An array of PublicCampaignInput objects, each representing the properties of a campaign to be created. This is a required field.',
    }),
  },
  { example: null },
)

export const PublicCampaignReadInputSchema = t.Object(
  {
    id: t.String({
      example: null,
      description:
        'The unique identifier for the campaign. It is a string and is required to retrieve the campaign details.',
    }),
  },
  { example: null },
)

export const BatchInputPublicCampaignReadInputSchema = t.Object(
  {
    inputs: t.Array(PublicCampaignReadInputSchema, {
      example: null,
      description:
        'An array of PublicCampaignReadInput objects, each containing the ID of a campaign to be read. This property is required.',
    }),
  },
  { example: null },
)

export const PublicBusinessUnitSchema = t.Object(
  {
    id: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: null,
      description: 'The unique identifier for the business unit, represented as a 64-bit integer.',
    }),
  },
  { example: null },
)

export const PublicCampaignSchema = t.Object(
  {
    businessUnits: t.Array(PublicBusinessUnitSchema, {
      example: null,
      description:
        'An array of business units associated with the campaign, where each business unit is represented by its unique identifier.',
    }),
    createdAt: t.Date({
      example: null,
      description: 'The date and time when the campaign was created, in ISO 8601 format.',
    }),
    id: t.String({ example: null, description: 'The unique identifier for the campaign.' }),
    properties: t.Record(t.String(), t.String({ example: null }), {
      example: null,
      description:
        'A map of custom property names to their values, representing specific attributes of the campaign.',
    }),
    updatedAt: t.Date({
      example: null,
      description: 'The date and time when the campaign was last updated, in ISO 8601 format.',
    }),
  },
  { example: null },
)

export const BatchResponsePublicCampaignSchema = t.Object(
  {
    completedAt: t.Date({
      example: null,
      description: 'The date and time when the batch operation was completed, in ISO 8601 format.',
    }),
    links: t.Optional(
      t.Record(t.String(), t.String({ example: null }), {
        example: null,
        description:
          'A map of link names to associated URIs that provide additional information related to the batch operation.',
      }),
    ),
    requestedAt: t.Optional(
      t.Date({
        example: null,
        description:
          'The date and time when the batch operation was requested, in ISO 8601 format.',
      }),
    ),
    results: t.Array(PublicCampaignSchema, {
      example: null,
      description:
        'An array of public campaign objects that represent the results of the batch operation.',
    }),
    startedAt: t.Date({
      example: null,
      description: 'The date and time when the batch operation started, in ISO 8601 format.',
    }),
    status: t.UnionEnum(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING'], {
      example: null,
      description:
        "The current status of the batch operation. Valid values include 'PENDING', 'PROCESSING', 'CANCELED', and 'COMPLETE'.",
      default: undefined,
    }),
  },
  { example: null },
)

export const NextPageSchema = t.Object(
  {
    after: t.String({
      example: null,
      description:
        'A string token that serves as the paging cursor, indicating the position after the last successfully read resource.',
    }),
    link: t.Optional(
      t.String({
        example: null,
        description: 'A string URL that provides a link to the next page of results.',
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
        'A string token used to identify the position before the current page in the paginated results.',
    }),
    link: t.Optional(
      t.String({
        example: null,
        description: 'A URL string that provides a link to the previous page of results.',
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

export const PublicCampaignAssetSchema = t.Object(
  {
    id: t.String({
      example: null,
      description: 'The unique identifier for the campaign asset, represented as a string.',
    }),
    metrics: t.Optional(
      t.Record(t.String(), t.Number({ example: null }), {
        example: null,
        description:
          'A collection of performance metrics for the campaign asset, represented as a map where each key is a metric name and each value is a number.',
      }),
    ),
    name: t.Optional(
      t.String({
        example: null,
        description: 'The name of the campaign asset, represented as a string.',
      }),
    ),
  },
  { example: null },
)

export const CollectionResponsePublicCampaignAssetSchema = t.Object(
  {
    paging: t.Optional(PagingSchema),
    results: t.Array(PublicCampaignAssetSchema, {
      example: null,
      description:
        'An array of PublicCampaignAsset objects, each representing an individual campaign asset.',
    }),
  },
  { example: null },
)

export const PublicCampaignWithAssetsSchema = t.Object(
  {
    assets: t.Record(t.String(), CollectionResponsePublicCampaignAssetSchema, {
      example: null,
      description:
        'A map of asset types to their respective collections of campaign assets, represented by CollectionResponsePublicCampaignAsset objects.',
    }),
    businessUnits: t.Array(PublicBusinessUnitSchema, {
      example: null,
      description:
        'An array of business units associated with the campaign, each represented by a PublicBusinessUnit object.',
    }),
    createdAt: t.Date({
      example: null,
      description: 'The date and time when the campaign was created, in ISO 8601 format.',
    }),
    id: t.String({
      example: null,
      description: 'The unique identifier for the campaign, represented as a string.',
    }),
    properties: t.Record(t.String(), t.String({ example: null }), {
      example: null,
      description: 'A map of custom property names to their values, where each value is a string.',
    }),
    updatedAt: t.Date({
      example: null,
      description: 'The date and time when the campaign was last updated, in ISO 8601 format.',
    }),
  },
  { example: null },
)

export const BatchResponsePublicCampaignWithAssetsSchema = t.Object(
  {
    completedAt: t.Date({
      example: null,
      description: 'The date and time when the batch operation was completed, in ISO 8601 format.',
    }),
    links: t.Optional(
      t.Record(t.String(), t.String({ example: null }), {
        example: null,
        description:
          'A map of link names to associated URIs, providing additional resources or documentation related to the batch operation.',
      }),
    ),
    requestedAt: t.Optional(
      t.Date({
        example: null,
        description:
          'The date and time when the batch operation was requested, in ISO 8601 format.',
      }),
    ),
    results: t.Array(PublicCampaignWithAssetsSchema, {
      example: null,
      description:
        'An array of PublicCampaignWithAssets objects, representing the campaigns involved in the batch operation.',
    }),
    startedAt: t.Date({
      example: null,
      description: 'The date and time when the batch operation started, in ISO 8601 format.',
    }),
    status: t.UnionEnum(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING'], {
      example: null,
      description:
        "The current status of the batch operation. Valid values include 'PENDING', 'PROCESSING', 'CANCELED', and 'COMPLETE'.",
      default: undefined,
    }),
  },
  { example: null },
)

export const ErrorDetailSchema = t.Object(
  {
    code: t.Optional(
      t.String({
        example: null,
        description: 'The status code associated with the error detail. This is a string.',
      }),
    ),
    context: t.Optional(
      t.Record(t.String(), t.Array(t.String({ example: null }), { example: null }), {
        example: '{missingScopes=[scope1, scope2]}',
        description:
          'Context about the error condition, provided as an object where each key is a context name and the value is an array of strings providing additional information.',
      }),
    ),
    in: t.Optional(
      t.String({
        example: null,
        description:
          'The name of the field or parameter in which the error was found. This is a string.',
      }),
    ),
    message: t.String({
      example: null,
      description:
        'A human readable message describing the error along with remediation steps where appropriate. This is a string.',
    }),
    subCategory: t.Optional(
      t.String({
        example: null,
        description:
          'A specific category that contains more specific detail about the error. This is a string.',
      }),
    ),
  },
  {
    example: null,
    description:
      'Represents detailed information about an error that occurred in the API. This component is used to provide additional context and specifics about errors, typically as part of an error response.',
  },
)

export const StandardErrorSchema = t.Object(
  {
    category: t.String({ example: null, description: 'A string categorizing the type of error.' }),
    context: t.Record(t.String(), t.Array(t.String({ example: null }), { example: null }), {
      example: null,
      description:
        'An object containing additional context about the error, with keys as context names and values as arrays of strings.',
    }),
    errors: t.Array(ErrorDetailSchema, {
      example: null,
      description: 'An array of ErrorDetail objects providing further information about the error.',
    }),
    id: t.Optional(
      t.String({
        example: null,
        description: 'A string representing a unique identifier for the error.',
      }),
    ),
    links: t.Record(t.String(), t.String({ example: null }), {
      example: null,
      description:
        'An object mapping link names to associated URIs that contain documentation or remediation steps related to the error.',
    }),
    message: t.String({
      example: null,
      description: 'A string containing a human-readable message describing the error.',
    }),
    status: t.String({
      example: null,
      description: 'A string indicating the status of the error.',
    }),
    subCategory: t.Optional(
      t.Object(
        {},
        {
          example: null,
          description: 'An object providing more specific categorization of the error.',
        },
      ),
    ),
  },
  { example: null, description: 'Ye olde error' },
)

export const BatchResponsePublicCampaignWithAssetsWithErrorsSchema = t.Object(
  {
    completedAt: t.Date({
      example: null,
      description: 'The date and time when the batch operation was completed, in ISO 8601 format.',
    }),
    errors: t.Optional(
      t.Array(StandardErrorSchema, {
        example: null,
        description:
          'An array of errors that occurred during the batch operation, each described by a standard error object.',
      }),
    ),
    links: t.Optional(
      t.Record(t.String(), t.String({ example: null }), {
        example: null,
        description:
          'A map of link names to associated URIs that provide additional information about the batch operation.',
      }),
    ),
    numErrors: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'The number of errors that occurred during the batch operation.',
      }),
    ),
    requestedAt: t.Optional(
      t.Date({
        example: null,
        description:
          'The date and time when the batch operation was requested, in ISO 8601 format.',
      }),
    ),
    results: t.Array(PublicCampaignWithAssetsSchema, {
      example: null,
      description:
        'An array of campaigns with their associated assets that were processed in the batch operation.',
    }),
    startedAt: t.Date({
      example: null,
      description: 'The date and time when the batch operation started, in ISO 8601 format.',
    }),
    status: t.UnionEnum(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING'], {
      example: null,
      description:
        "The current status of the batch operation. Valid values include 'PENDING', 'PROCESSING', 'CANCELED', and 'COMPLETE'.",
      default: undefined,
    }),
  },
  { example: null },
)

export const BatchResponsePublicCampaignWithErrorsSchema = t.Object(
  {
    completedAt: t.Date({
      example: null,
      description: 'The date and time when the batch operation was completed, in ISO 8601 format.',
    }),
    errors: t.Optional(
      t.Array(StandardErrorSchema, {
        example: null,
        description:
          'An array of standard error objects detailing any errors that occurred during the batch operation.',
      }),
    ),
    links: t.Optional(
      t.Record(t.String(), t.String({ example: null }), {
        example: null,
        description:
          'A map of link names to associated URIs, providing additional information or actions related to the batch operation.',
      }),
    ),
    numErrors: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'The number of errors encountered during the batch operation.',
      }),
    ),
    requestedAt: t.Optional(
      t.Date({
        example: null,
        description:
          'The date and time when the batch operation was requested, in ISO 8601 format.',
      }),
    ),
    results: t.Array(PublicCampaignSchema, {
      example: null,
      description:
        'An array of public campaign objects representing the results of the batch operation.',
    }),
    startedAt: t.Date({
      example: null,
      description: 'The date and time when the batch operation started, in ISO 8601 format.',
    }),
    status: t.UnionEnum(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING'], {
      example: null,
      description:
        "The current status of the batch operation. Valid values include 'PENDING', 'PROCESSING', 'CANCELED', and 'COMPLETE'.",
      default: undefined,
    }),
  },
  { example: null },
)

export const ForwardPagingSchema = t.Object(
  { next: t.Optional(NextPageSchema) },
  {
    example: null,
    description:
      'Paging information for forward-only pagination. Contains the next page reference when more results are available; omitted or empty on the last page.',
  },
)

export const ContactReferenceSchema = t.Object(
  {
    id: t.String({
      example: null,
      description: 'The unique identifier for the contact reference, represented as a string.',
    }),
  },
  { example: null },
)

export const CollectionResponseContactReferenceForwardPagingSchema = t.Object(
  {
    paging: t.Optional(ForwardPagingSchema),
    results: t.Array(ContactReferenceSchema, {
      example: null,
      description:
        'An array of contact references, each representing a contact associated with the campaign. Each item in the array is a ContactReference object.',
    }),
  },
  { example: null },
)

export const CollectionResponsePublicCampaignAssetForwardPagingSchema = t.Object(
  {
    paging: t.Optional(ForwardPagingSchema),
    results: t.Array(PublicCampaignAssetSchema, {
      example: null,
      description: 'An array of PublicCampaignAsset objects, each representing a campaign asset.',
    }),
  },
  { example: null },
)

export const CollectionResponseStringNoPagingSchema = t.Object(
  {
    results: t.Array(t.String({ example: null }), {
      example: null,
      description:
        'An array of strings representing the collection of results returned by the API. Each item in the array is a string.',
    }),
  },
  { example: null },
)

export const CollectionResponseWithTotalPublicCampaignSchema = t.Object(
  {
    paging: t.Optional(PagingSchema),
    results: t.Array(PublicCampaignSchema, {
      example: null,
      description:
        'An array of PublicCampaign objects, each representing a campaign with its associated details.',
    }),
    total: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description: 'An integer representing the total number of campaigns available.',
    }),
  },
  { example: null },
)

export const ErrorSchema = t.Object(
  {
    category: t.String({
      example: null,
      description: 'The error category, represented as a string.',
    }),
    context: t.Optional(
      t.Record(t.String(), t.Array(t.String({ example: null }), { example: null }), {
        example: '{invalidPropertyName=[propertyValue], missingScopes=[scope1, scope2]}',
        description:
          'An object providing context about the error condition, where each key is a string and each value is an array of strings.',
      }),
    ),
    correlationId: t.String({
      format: 'uuid',
      example: 'aeb5f871-7f07-4993-9211-075dc63e7cbf',
      description:
        'A unique identifier for the request, formatted as a UUID. This should be included with any error reports or support tickets.',
    }),
    errors: t.Optional(
      t.Array(ErrorDetailSchema, {
        example: null,
        description:
          'An array providing further information about the error, with each item being an ErrorDetail object.',
      }),
    ),
    links: t.Optional(
      t.Record(t.String(), t.String({ example: null }), {
        example: null,
        description:
          'A map of link names to associated URIs containing documentation about the error or recommended remediation steps, represented as an object with string values.',
      }),
    ),
    message: t.String({
      example: 'An error occurred',
      description:
        'A human readable message describing the error along with remediation steps where appropriate. It is a string.',
    }),
    subCategory: t.Optional(
      t.String({
        example: null,
        description:
          'A specific category that contains more specific detail about the error, represented as a string.',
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

export const MetricsCountersSchema = t.Object(
  {
    influencedContacts: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description:
        'The number of contacts that were influenced by the campaign. This is an integer value.',
    }),
    newContactsFirstTouch: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description:
        'The number of new contacts that had their first interaction with the campaign. This is an integer value.',
    }),
    newContactsLastTouch: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description:
        'The number of new contacts that had their last interaction with the campaign. This is an integer value.',
    }),
    sessions: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description: 'The number of sessions associated with the campaign. This is an integer value.',
    }),
  },
  { example: null },
)

export const PublicBudgetItemSchema = t.Object(
  {
    amount: t.Number({
      example: null,
      description: 'The financial amount allocated to this budget item, represented as a number.',
    }),
    createdAt: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: null,
      description: 'A Unix timestamp in milliseconds indicating when this budget item was created.',
    }),
    description: t.Optional(
      t.String({
        example: null,
        description: 'A description of the budget item, represented as a string.',
      }),
    ),
    id: t.String({
      example: null,
      description: 'The unique identifier for this budget item, represented as a string.',
    }),
    name: t.String({
      example: null,
      description: 'The name of the budget item, represented as a string.',
    }),
    order: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description:
        'An integer representing the order or sequence of this budget item within the campaign.',
    }),
    updatedAt: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: null,
      description:
        'A Unix timestamp in milliseconds indicating when this budget item was last updated.',
    }),
  },
  { example: null },
)

export const PublicBudgetItemInputSchema = t.Object(
  {
    amount: t.Number({
      example: null,
      description: 'The monetary value of the budget item, represented as a number.',
    }),
    description: t.Optional(
      t.String({
        example: null,
        description: 'A string providing additional details about the budget item.',
      }),
    ),
    name: t.String({
      example: null,
      description: 'The name of the budget item. It is a string that identifies the budget item.',
    }),
    order: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description: 'An integer indicating the order or sequence of the budget item.',
    }),
  },
  { example: null },
)

export const PublicSpendItemSchema = t.Object(
  {
    amount: t.Number({
      example: null,
      description: 'The financial amount associated with the spend item, represented as a number.',
    }),
    createdAt: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: null,
      description: 'A Unix timestamp in milliseconds indicating when the spend item was created.',
    }),
    description: t.Optional(
      t.String({
        example: null,
        description: 'A string providing additional details about the spend item.',
      }),
    ),
    id: t.String({
      example: null,
      description: 'The unique identifier for the spend item, represented as a string.',
    }),
    name: t.String({
      example: null,
      description: 'The name of the spend item, represented as a string.',
    }),
    order: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description: 'An integer indicating the order or sequence of the spend item.',
    }),
    updatedAt: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: null,
      description:
        'A Unix timestamp in milliseconds indicating when the spend item was last updated.',
    }),
  },
  { example: null },
)

export const PublicBudgetTotalsSchema = t.Object(
  {
    budgetItems: t.Array(PublicBudgetItemSchema, {
      example: null,
      description:
        'An array of budget items associated with the campaign, each represented by a PublicBudgetItem object.',
    }),
    budgetTotal: t.Optional(
      t.Number({
        example: null,
        description:
          'The total amount of the budget allocated for the campaign, expressed as a number.',
      }),
    ),
    currencyCode: t.UnionEnum(
      [
        'AED',
        'AFN',
        'ALL',
        'AMD',
        'ANG',
        'AOA',
        'ARS',
        'AUD',
        'AWG',
        'AZN',
        'BAM',
        'BBD',
        'BDT',
        'BGN',
        'BHD',
        'BIF',
        'BMD',
        'BND',
        'BOB',
        'BOV',
        'BRL',
        'BSD',
        'BTN',
        'BWP',
        'BYN',
        'BZD',
        'CAD',
        'CDF',
        'CHE',
        'CHF',
        'CHW',
        'CLF',
        'CLP',
        'CNY',
        'COP',
        'COU',
        'CRC',
        'CUC',
        'CUP',
        'CVE',
        'CZK',
        'DJF',
        'DKK',
        'DOP',
        'DZD',
        'EGP',
        'ERN',
        'ETB',
        'EUR',
        'FJD',
        'FKP',
        'GBP',
        'GEL',
        'GHS',
        'GIP',
        'GMD',
        'GNF',
        'GTQ',
        'GYD',
        'HKD',
        'HNL',
        'HRK',
        'HTG',
        'HUF',
        'IDR',
        'ILS',
        'INR',
        'IQD',
        'IRR',
        'ISK',
        'JMD',
        'JOD',
        'JPY',
        'KES',
        'KGS',
        'KHR',
        'KMF',
        'KPW',
        'KRW',
        'KWD',
        'KYD',
        'KZT',
        'LAK',
        'LBP',
        'LKR',
        'LRD',
        'LSL',
        'LYD',
        'MAD',
        'MDL',
        'MGA',
        'MKD',
        'MMK',
        'MNT',
        'MOP',
        'MRU',
        'MUR',
        'MVR',
        'MWK',
        'MXN',
        'MXV',
        'MYR',
        'MZN',
        'NAD',
        'NGN',
        'NIO',
        'NOK',
        'NPR',
        'NZD',
        'OMR',
        'PAB',
        'PEN',
        'PGK',
        'PHP',
        'PKR',
        'PLN',
        'PYG',
        'QAR',
        'RON',
        'RSD',
        'RUB',
        'RWF',
        'SAR',
        'SBD',
        'SCR',
        'SDG',
        'SEK',
        'SGD',
        'SHP',
        'SLL',
        'SOS',
        'SRD',
        'SSP',
        'STN',
        'SVC',
        'SYP',
        'SZL',
        'THB',
        'TJS',
        'TMT',
        'TND',
        'TOP',
        'TRY',
        'TTD',
        'TWD',
        'TZS',
        'UAH',
        'UGX',
        'USD',
        'USN',
        'UYI',
        'UYU',
        'UZS',
        'VEF',
        'VND',
        'VUV',
        'WST',
        'XAF',
        'XAG',
        'XAU',
        'XBA',
        'XBB',
        'XBC',
        'XBD',
        'XCD',
        'XDR',
        'XOF',
        'XPD',
        'XPF',
        'XPT',
        'XSU',
        'XUA',
        'YER',
        'ZAR',
        'ZMW',
        'ZWL',
      ],
      {
        example: null,
        description:
          "The currency code used for the budget and spending amounts, represented as a string. Valid values include standard currency codes such as 'USD', 'EUR', 'JPY', etc.",
        default: undefined,
      },
    ),
    remainingBudget: t.Optional(
      t.Number({
        example: null,
        description:
          'The remaining budget available for the campaign, calculated as the difference between the budgetTotal and spendTotal, expressed as a number.',
      }),
    ),
    spendItems: t.Array(PublicSpendItemSchema, {
      example: null,
      description:
        'An array of spend items associated with the campaign, each represented by a PublicSpendItem object.',
    }),
    spendTotal: t.Optional(
      t.Number({
        example: null,
        description: 'The total amount spent in the campaign, expressed as a number.',
      }),
    ),
  },
  { example: null },
)

export const PublicCampaignCloneInputSchema = t.Object(
  {
    assetsToClone: t.Record(t.String(), t.Array(t.String({ example: null }), { example: null }), {
      example: null,
      description:
        'A map of asset types to be cloned, where each key is an asset type and the value is an array of asset identifiers. It is an object.',
    }),
    audience: t.Optional(
      t.String({
        example: null,
        description: 'The target audience for the cloned campaign. It is a string.',
      }),
    ),
    currencyCode: t.Optional(
      t.String({
        example: null,
        description:
          "The currency code for the cloned campaign's budget. It is a string. This value is optional.",
      }),
    ),
    endDate: t.Optional(
      t.String({
        example: null,
        description:
          'The end date for the cloned campaign. It is a string in ISO 8601 format (YYYY-MM-DD).  If omitted, this will match the start date of the source campaign.',
      }),
    ),
    name: t.String({
      example: null,
      description:
        'The name for the new cloned campaign. It is a string. The name needs to be unique compared to other campaigns in the portal.',
    }),
    notes: t.Optional(
      t.String({
        example: null,
        description:
          'Additional notes or comments about the cloned campaign. It is a string. This value is optional.',
      }),
    ),
    shouldCloneDraftNodes: t.Boolean({
      example: null,
      description:
        'A boolean indicating whether draft nodes should be cloned. By default this is true.',
    }),
    shouldCloneEdges: t.Boolean({
      example: null,
      description: 'A boolean indicating whether edges should be cloned. By default this is true.',
    }),
    shouldCloneStickyNotes: t.Boolean({
      example: null,
      description:
        'A boolean indicating whether sticky notes should be cloned. By default this is true.',
    }),
    shouldCloneTasks: t.Boolean({
      example: null,
      description: 'A boolean indicating whether tasks should be cloned. By default this is true.',
    }),
    shouldCloneTrackingUrls: t.Boolean({
      example: null,
      description:
        'A boolean indicating whether tracking URLs should be cloned. By default this is true.',
    }),
    sourceCampaignGuid: t.String({
      example: null,
      description: 'The unique identifier of the campaign to be cloned. It is a string.',
    }),
    startDate: t.Optional(
      t.String({
        example: null,
        description:
          'The start date for the cloned campaign. It is a string in ISO 8601 format (YYYY-MM-DD). If omitted, this will match the start date of the source campaign.',
      }),
    ),
  },
  { example: null },
)

export const PublicCampaignCloneResponseSchema = t.Object(
  {
    campaignGuid: t.String({
      example: null,
      description: 'The unique identifier for the newly cloned campaign.',
    }),
    status: t.UnionEnum(['COMPLETE', 'FAILED', 'PARTIAL_FAILURE', 'PENDING'], {
      example: null,
      description:
        "The status of the cloning operation. Valid values include 'PENDING', 'COMPLETE', 'FAILED', and 'PARTIAL_FAILURE'.",
      default: undefined,
    }),
  },
  { example: null },
)

export const PublicSpendItemInputSchema = t.Object(
  {
    amount: t.Number({
      example: null,
      description: 'The monetary value of the spend item, represented as a number.',
    }),
    description: t.Optional(
      t.String({
        example: null,
        description: 'A string providing additional details or context about the spend item.',
      }),
    ),
    name: t.String({
      example: null,
      description: 'The name of the spend item, represented as a string.',
    }),
    order: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description: 'An integer indicating the order or sequence of the spend item within a list.',
    }),
  },
  { example: null },
)

export const RevenueAttributionAggregateSchema = t.Object(
  {
    contactsNumber: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'An integer representing the number of contacts associated with the campaign.',
      }),
    ),
    currencyCode: t.Optional(
      t.UnionEnum(
        [
          'AED',
          'AFN',
          'ALL',
          'AMD',
          'ANG',
          'AOA',
          'ARS',
          'AUD',
          'AWG',
          'AZN',
          'BAM',
          'BBD',
          'BDT',
          'BGN',
          'BHD',
          'BIF',
          'BMD',
          'BND',
          'BOB',
          'BOV',
          'BRL',
          'BSD',
          'BTN',
          'BWP',
          'BYN',
          'BZD',
          'CAD',
          'CDF',
          'CHE',
          'CHF',
          'CHW',
          'CLF',
          'CLP',
          'CNY',
          'COP',
          'COU',
          'CRC',
          'CUC',
          'CUP',
          'CVE',
          'CZK',
          'DJF',
          'DKK',
          'DOP',
          'DZD',
          'EGP',
          'ERN',
          'ETB',
          'EUR',
          'FJD',
          'FKP',
          'GBP',
          'GEL',
          'GHS',
          'GIP',
          'GMD',
          'GNF',
          'GTQ',
          'GYD',
          'HKD',
          'HNL',
          'HRK',
          'HTG',
          'HUF',
          'IDR',
          'ILS',
          'INR',
          'IQD',
          'IRR',
          'ISK',
          'JMD',
          'JOD',
          'JPY',
          'KES',
          'KGS',
          'KHR',
          'KMF',
          'KPW',
          'KRW',
          'KWD',
          'KYD',
          'KZT',
          'LAK',
          'LBP',
          'LKR',
          'LRD',
          'LSL',
          'LYD',
          'MAD',
          'MDL',
          'MGA',
          'MKD',
          'MMK',
          'MNT',
          'MOP',
          'MRU',
          'MUR',
          'MVR',
          'MWK',
          'MXN',
          'MXV',
          'MYR',
          'MZN',
          'NAD',
          'NGN',
          'NIO',
          'NOK',
          'NPR',
          'NZD',
          'OMR',
          'PAB',
          'PEN',
          'PGK',
          'PHP',
          'PKR',
          'PLN',
          'PYG',
          'QAR',
          'RON',
          'RSD',
          'RUB',
          'RWF',
          'SAR',
          'SBD',
          'SCR',
          'SDG',
          'SEK',
          'SGD',
          'SHP',
          'SLL',
          'SOS',
          'SRD',
          'SSP',
          'STN',
          'SVC',
          'SYP',
          'SZL',
          'THB',
          'TJS',
          'TMT',
          'TND',
          'TOP',
          'TRY',
          'TTD',
          'TWD',
          'TZS',
          'UAH',
          'UGX',
          'USD',
          'USN',
          'UYI',
          'UYU',
          'UZS',
          'VEF',
          'VND',
          'VUV',
          'WST',
          'XAF',
          'XAG',
          'XAU',
          'XBA',
          'XBB',
          'XBC',
          'XBD',
          'XCD',
          'XDR',
          'XOF',
          'XPD',
          'XPF',
          'XPT',
          'XSU',
          'XUA',
          'YER',
          'ZAR',
          'ZMW',
          'ZWL',
        ],
        {
          example: null,
          description:
            "A string representing the currency code for the financial amounts, following ISO 4217 standards. Valid values include currency codes like 'USD', 'EUR', 'JPY', etc.",
          default: undefined,
        },
      ),
    ),
    dealAmount: t.Optional(
      t.Number({
        example: null,
        description:
          'A number representing the total amount from deals associated with the campaign.',
      }),
    ),
    dealsNumber: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'An integer indicating the number of deals associated with the campaign.',
      }),
    ),
    revenueAmount: t.Optional(
      t.Number({
        example: null,
        description: 'A number indicating the total revenue amount attributed to the campaign.',
      }),
    ),
  },
  { example: null },
)
