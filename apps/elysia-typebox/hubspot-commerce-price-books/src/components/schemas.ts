import { t } from 'elysia'

export const PriceBookAddProductRequestSchema = t.Object(
  {
    productId: t.String({
      example: null,
      description:
        'The unique identifier of the product to be added to the price book. It is a string and is required.',
    }),
  },
  { example: null },
)

export const BatchInputPriceBookAddProductRequestSchema = t.Object(
  {
    inputs: t.Array(PriceBookAddProductRequestSchema, {
      example: null,
      description:
        'An array of PriceBookAddProductRequest objects, each representing a product to be added to the price book. This property is required.',
    }),
  },
  { example: null },
)

export const PriceUpdateEntrySchema = t.Object(
  {
    currencyCode: t.String({
      example: null,
      description: 'The currency code for the price, represented as a string.',
    }),
    maxQuantity: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'The maximum quantity applicable for this price, represented as a string.',
      }),
    ),
    price: t.Optional(
      t.Number({
        example: null,
        description:
          'An object representing the price details for the entry. The specific structure of this object is not detailed in the specification.',
      }),
    ),
  },
  { example: null },
)

export const PricingUpdateRequestSchema = t.Object(
  {
    prices: t.Array(PriceUpdateEntrySchema, {
      example: null,
      description:
        'An array of PriceUpdateEntry objects, each representing the pricing details for a product, including the currency code and amount.',
    }),
  },
  { example: null },
)

export const PriceBookItemUpdateRequestSchema = t.Object(
  {
    archived: t.Optional(
      t.Boolean({
        example: null,
        description: 'A boolean indicating whether the price book item is archived.',
      }),
    ),
    billingFrequency: t.Optional(
      t.UnionEnum(
        [
          'ANNUALLY',
          'BIWEEKLY',
          'MONTHLY',
          'PER_FIVE_YEARS',
          'PER_FOUR_YEARS',
          'PER_SIX_MONTHS',
          'PER_THREE_YEARS',
          'PER_TWO_YEARS',
          'QUARTERLY',
          'WEEKLY',
        ],
        {
          example: null,
          description:
            'An object specifying the frequency at which billing occurs for the price book item.',
          default: undefined,
        },
      ),
    ),
    billingPeriod: t.Optional(
      t.String({
        example: null,
        description:
          'An object specifying the period over which billing occurs for the price book item.',
      }),
    ),
    customProperties: t.Record(t.String(), t.String({ example: null }), {
      example: null,
      description:
        'A map of custom property names to their values, allowing for additional customization of the price book item.',
    }),
    pricing: t.Optional(PricingUpdateRequestSchema),
    status: t.Optional(
      t.UnionEnum(['active', 'inactive'], {
        example: null,
        description: 'An object indicating the current status of the price book item.',
        default: undefined,
      }),
    ),
  },
  { example: null },
)

export const PriceBookItemBatchUpdateInputSchema = t.Object(
  {
    id: t.String({
      example: null,
      description: 'The unique identifier for the price book item to be updated. It is a string.',
    }),
    properties: PriceBookItemUpdateRequestSchema,
  },
  { example: null },
)

export const BatchInputPriceBookItemBatchUpdateInputSchema = t.Object(
  {
    inputs: t.Array(PriceBookItemBatchUpdateInputSchema, {
      example: null,
      description:
        'An array of objects, each representing a price book item to be updated. Each object must conform to the PriceBookItemBatchUpdateInput schema.',
    }),
  },
  { example: null },
)

export const SimplePublicObjectIdSchema = t.Object(
  {
    id: t.String({
      example: '430001',
      description: 'The unique identifier for this object, represented as a string.',
    }),
  },
  { example: null, description: 'Contains the Id of a Public Object' },
)

export const BatchInputSimplePublicObjectIdSchema = t.Object(
  {
    inputs: t.Array(SimplePublicObjectIdSchema, {
      example: null,
      description:
        'An array of SimplePublicObjectId objects, each representing a unique identifier for a public object. This property is required and is used to specify the objects involved in the batch operation.',
    }),
  },
  {
    example: null,
    description:
      'Represents a batch input payload containing a list of simple public object IDs. This component is used when performing batch operations on multiple objects within HubSpot.',
  },
)

export const PriceEntrySchema = t.Object(
  {
    currencyCode: t.String({
      example: null,
      description: 'A string representing the currency in which the price is denominated.',
    }),
    maxQuantity: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description:
          'A string specifying the maximum quantity for which this pricing entry is applicable.',
      }),
    ),
    price: t.Number({
      example: null,
      description: 'A number indicating the price of the product or service.',
    }),
  },
  { example: null },
)

export const PricingSchema = t.Object(
  {
    prices: t.Array(PriceEntrySchema, {
      example: null,
      description:
        'An array of price entries, each detailing the amount and currency for a specific pricing tier.',
    }),
    pricingModel: t.UnionEnum(['FLAT', 'GRADUATED', 'STAIRSTEP', 'VOLUME'], {
      example: null,
      description:
        "The type of pricing model applied, which can be one of the following: 'FLAT', 'GRADUATED', 'STAIRSTEP', or 'VOLUME'.",
      default: undefined,
    }),
  },
  { example: null },
)

export const PriceBookItemResponseSchema = t.Object(
  {
    archived: t.Optional(
      t.Boolean({
        example: null,
        description: 'A boolean indicating whether the price book item is archived.',
      }),
    ),
    archivedAt: t.Optional(
      t.Date({
        example: null,
        description: 'The date and time when the price book item was archived, in ISO 8601 format.',
      }),
    ),
    billingFrequency: t.Optional(
      t.UnionEnum(
        [
          'ANNUALLY',
          'BIWEEKLY',
          'MONTHLY',
          'PER_FIVE_YEARS',
          'PER_FOUR_YEARS',
          'PER_SIX_MONTHS',
          'PER_THREE_YEARS',
          'PER_TWO_YEARS',
          'QUARTERLY',
          'WEEKLY',
        ],
        {
          example: null,
          description:
            "The frequency at which billing occurs for the price book item. Valid values include 'annually', 'biweekly', 'monthly', 'one_time', 'per_five_years', 'per_four_years', 'per_six_months', 'per_three_years', 'per_two_years', 'quarterly', and 'weekly'.",
          default: undefined,
        },
      ),
    ),
    billingPeriod: t.Optional(
      t.String({ example: null, description: 'The billing period for the price book item.' }),
    ),
    costOfGoodsSold: t.Optional(
      t.String({ example: null, description: 'The cost of goods sold for the price book item.' }),
    ),
    createdAt: t.Optional(
      t.Date({
        example: null,
        description: 'The date and time when the price book item was created, in ISO 8601 format.',
      }),
    ),
    customProperties: t.Record(t.String(), t.String({ example: null }), {
      example: null,
      description: 'A map of custom property names to their values for the price book item.',
    }),
    description: t.Optional(
      t.String({ example: null, description: 'A description of the price book item.' }),
    ),
    id: t.String({ example: null, description: 'The unique identifier for the price book item.' }),
    images: t.Optional(
      t.String({
        example: null,
        description: 'A string representing images associated with the price book item.',
      }),
    ),
    name: t.Optional(t.String({ example: null, description: 'The name of the price book item.' })),
    priceBookId: t.Optional(
      t.String({
        example: null,
        description: 'The unique identifier for the price book containing this item.',
      }),
    ),
    pricing: t.Optional(PricingSchema),
    productClassification: t.Optional(
      t.UnionEnum(['BUNDLE', 'STANDALONE', 'VARIANT'], {
        example: null,
        description:
          "The classification of the product. Valid values include 'BUNDLE', 'STANDALONE', and 'VARIANT'.",
        default: undefined,
      }),
    ),
    productId: t.String({
      example: null,
      description: 'The unique identifier for the product associated with the price book item.',
    }),
    productType: t.Optional(
      t.UnionEnum(['INVENTORY', 'NON_INVENTORY', 'SERVICE'], {
        example: null,
        description:
          "The type of product. Valid values include 'INVENTORY', 'NON_INVENTORY', and 'SERVICE'.",
        default: undefined,
      }),
    ),
    recurringBillingTerms: t.Optional(
      t.UnionEnum(['AUTOMATICALLY_RENEW', 'FIXED'], {
        example: null,
        description:
          "The terms of recurring billing for the price book item. Valid values include 'AUTOMATICALLY_RENEW' and 'FIXED'.",
        default: undefined,
      }),
    ),
    sku: t.Optional(
      t.String({
        example: null,
        description: 'The stock keeping unit (SKU) of the price book item.',
      }),
    ),
    status: t.Optional(
      t.UnionEnum(['active', 'inactive'], {
        example: null,
        description:
          "The current status of the price book item. Valid values include 'active' and 'inactive'.",
        default: undefined,
      }),
    ),
    taxCategory: t.Optional(
      t.String({ example: null, description: 'The tax category of the price book item.' }),
    ),
    updatedAt: t.Optional(
      t.Date({
        example: null,
        description:
          'The date and time when the price book item was last updated, in ISO 8601 format.',
      }),
    ),
    url: t.Optional(
      t.String({ example: null, description: 'A URL associated with the price book item.' }),
    ),
  },
  { example: null },
)

export const BatchResponsePriceBookItemResponseSchema = t.Object(
  {
    completedAt: t.Date({
      example: null,
      description: 'The date and time when the batch operation was completed, in ISO 8601 format.',
    }),
    links: t.Optional(
      t.Record(t.String(), t.String({ example: null }), {
        example: null,
        description:
          'A map of link names to associated URIs providing additional information or actions related to the batch operation.',
      }),
    ),
    requestedAt: t.Optional(
      t.Date({
        example: null,
        description:
          'The date and time when the batch operation was requested, in ISO 8601 format.',
      }),
    ),
    results: t.Array(PriceBookItemResponseSchema, {
      example: null,
      description:
        'An array of PriceBookItemResponse objects representing the individual results of the batch operation.',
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
      t.String({ example: null, description: 'The status code associated with the error detail.' }),
    ),
    context: t.Optional(
      t.Record(t.String(), t.Array(t.String({ example: null }), { example: null }), {
        example: '{missingScopes=[scope1, scope2]}',
        description:
          'Context about the error condition, which may include additional information such as missing scopes or invalid property names.',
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
        'A human readable message describing the error along with remediation steps where appropriate. This is a required property.',
    }),
    subCategory: t.Optional(
      t.String({
        example: null,
        description: 'A specific category that contains more specific detail about the error.',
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
    category: t.String({
      example: null,
      description: 'A string specifying the category of the error.',
    }),
    context: t.Record(t.String(), t.Array(t.String({ example: null }), { example: null }), {
      example: null,
      description:
        'An object containing additional context about the error, with each key mapping to an array of strings.',
    }),
    errors: t.Array(ErrorDetailSchema, {
      example: null,
      description: 'An array of ErrorDetail objects providing further information about the error.',
    }),
    id: t.Optional(
      t.String({
        example: null,
        description: 'A string representing the unique identifier of the error.',
      }),
    ),
    links: t.Record(t.String(), t.String({ example: null }), {
      example: null,
      description:
        'An object mapping link names to URIs that provide documentation or remediation steps related to the error.',
    }),
    message: t.String({
      example: null,
      description: 'A string containing a human-readable message that describes the error.',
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
          description: 'An object providing more specific details about the error category.',
        },
      ),
    ),
  },
  { example: null, description: 'Ye olde error' },
)

export const BatchResponsePriceBookItemResponseWithErrorsSchema = t.Object(
  {
    completedAt: t.Date({
      example: null,
      description: 'The date and time when the batch operation was completed, in ISO 8601 format.',
    }),
    errors: t.Optional(
      t.Array(StandardErrorSchema, {
        example: null,
        description:
          'An array of errors encountered during the batch operation, each represented as a StandardError object.',
      }),
    ),
    links: t.Optional(
      t.Record(t.String(), t.String({ example: null }), {
        example: null,
        description:
          'A map of link names to associated URIs, providing additional context or actions related to the batch operation.',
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
    results: t.Array(PriceBookItemResponseSchema, {
      example: null,
      description:
        'An array of results from the batch operation, each represented as a PriceBookItemResponse object.',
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

export const BatchResponseSimplePublicObjectIdWithErrorsSchema = t.Object(
  {
    completedAt: t.Date({ example: null }),
    errors: t.Optional(t.Array(StandardErrorSchema, { example: null })),
    links: t.Optional(t.Record(t.String(), t.String({ example: null }), { example: null })),
    numErrors: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: null }),
    ),
    requestedAt: t.Optional(t.Date({ example: null })),
    results: t.Array(SimplePublicObjectIdSchema, { example: null }),
    startedAt: t.Date({ example: null }),
    status: t.UnionEnum(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING'], {
      example: null,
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
        'A string token used as a cursor for pagination to retrieve the next set of results.',
    }),
    link: t.Optional(
      t.String({
        example: null,
        description: 'A string URL that provides a direct link to the next page of results.',
      }),
    ),
  },
  {
    example: null,
    description:
      'Specifies the paging information needed to retrieve the next set of results in a paginated API response',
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

export const CollectionResponsePriceBookItemResponseForwardPagingSchema = t.Object(
  {
    paging: t.Optional(ForwardPagingSchema),
    results: t.Array(PriceBookItemResponseSchema, {
      example: null,
      description:
        'An array of price book items, each represented by a PriceBookItemResponse object.',
    }),
  },
  { example: null },
)

export const PriceBookResponseSchema = t.Object(
  {
    archived: t.Optional(
      t.Boolean({
        example: null,
        description: 'A boolean indicating whether this price book is archived.',
      }),
    ),
    archivedAt: t.Optional(
      t.Date({
        example: null,
        description: 'The date and time when this price book was archived.',
      }),
    ),
    autoAssignmentEnabled: t.Boolean({
      example: null,
      description:
        'Indicates whether auto-assignment is enabled for the price book. A boolean value.',
    }),
    countOfIncludedProducts: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description: 'The number of products included in this price book.',
    }),
    createdAt: t.Optional(
      t.Date({ example: null, description: 'The date and time when this price book was created.' }),
    ),
    customProperties: t.Record(t.String(), t.String({ example: null }), {
      example: null,
      description: 'A map of custom property names to their values for this price book.',
    }),
    description: t.Optional(
      t.String({ example: null, description: 'A description of the price book.' }),
    ),
    id: t.String({ example: null, description: 'The unique identifier for this price book.' }),
    name: t.Optional(t.String({ example: null, description: 'The name of the price book.' })),
    status: t.UnionEnum(['ACTIVE', 'INACTIVE'], {
      example: null,
      description:
        "The current status of the price book. Valid values include 'ACTIVE' and 'INACTIVE'.",
      default: undefined,
    }),
    supportedCurrencies: t.Array(t.String({ example: null }), {
      example: null,
      description: 'An array of currency codes that this price book supports.',
    }),
    updatedAt: t.Optional(
      t.Date({
        example: null,
        description: 'The date and time when this price book was last updated.',
      }),
    ),
  },
  { example: null },
)

export const CollectionResponsePriceBookResponseForwardPagingSchema = t.Object(
  {
    paging: t.Optional(ForwardPagingSchema),
    results: t.Array(PriceBookResponseSchema, {
      example: null,
      description:
        'An array of price book objects, each represented by the PriceBookResponse schema.',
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
          'An object providing context about the error condition. It contains additional properties, each being an array of strings.',
      }),
    ),
    correlationId: t.String({
      format: 'uuid',
      example: 'aeb5f871-7f07-4993-9211-075dc63e7cbf',
      description:
        'A unique identifier for the request, represented as a UUID string. Include this value with any error reports or support tickets.',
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
          'An object that maps link names to associated URIs containing documentation about the error or recommended remediation steps. Each property is a string.',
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

export const PriceBookCreateRequestSchema = t.Object(
  {
    customProperties: t.Record(t.String(), t.String({ example: null }), {
      example: null,
      description:
        'An object containing custom properties for the price book. Each property is a key-value pair where the key is a string and the value is also a string. This is a required property.',
    }),
    description: t.Optional(
      t.String({
        example: null,
        description: 'A description of the price book. This is an optional string property.',
      }),
    ),
    name: t.String({
      example: null,
      description: 'The name of the price book. It is a required string property.',
    }),
    supportedCurrencies: t.Array(t.String({ example: null }), {
      example: null,
      description:
        'An array of strings representing the currencies supported by the price book. This is a required property.',
    }),
  },
  { example: null },
)

export const PriceBookUpdateRequestSchema = t.Object(
  {
    customProperties: t.Record(t.String(), t.String({ example: null }), {
      example: null,
      description:
        'An object containing custom properties for the price book, where each key is a property name and the value is a string.',
    }),
    description: t.Optional(
      t.String({
        example: null,
        description: 'An object representing the description of the price book to be updated.',
      }),
    ),
    name: t.Optional(
      t.String({
        example: null,
        description: 'An object representing the name of the price book to be updated.',
      }),
    ),
    supportedCurrencies: t.Optional(
      t.Array(t.String({ example: null }), {
        example: null,
        description: 'An array of strings representing the currencies supported by the price book.',
      }),
    ),
  },
  { example: null },
)

export const PriceBookValidateResponseSchema = t.Object(
  {
    errors: t.Array(ErrorDetailSchema, {
      example: null,
      description:
        'An array of ErrorDetail objects providing information about any errors encountered during validation.',
    }),
    isValid: t.Boolean({
      example: null,
      description: 'A boolean indicating whether the price book is valid.',
    }),
  },
  { example: null },
)
