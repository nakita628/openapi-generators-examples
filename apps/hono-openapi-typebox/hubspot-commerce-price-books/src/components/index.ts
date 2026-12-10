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

export const PriceBookAddProductRequestSchema = Type.Object(
  {
    productId: Type.String({
      description:
        'The unique identifier of the product to be added to the price book. It is a string and is required.',
      examples: [null],
    }),
  },
  { ref: 'PriceBookAddProductRequest', examples: [null] },
)

export type PriceBookAddProductRequest = Static<typeof PriceBookAddProductRequestSchema>

export const BatchInputPriceBookAddProductRequestSchema = Type.Object(
  {
    inputs: Type.Array(PriceBookAddProductRequestSchema, {
      description:
        'An array of PriceBookAddProductRequest objects, each representing a product to be added to the price book. This property is required.',
      examples: [null],
    }),
  },
  { ref: 'BatchInputPriceBookAddProductRequest', examples: [null] },
)

export type BatchInputPriceBookAddProductRequest = Static<
  typeof BatchInputPriceBookAddProductRequestSchema
>

export const PriceUpdateEntrySchema = Type.Object(
  {
    currencyCode: Type.String({
      description: 'The currency code for the price, represented as a string.',
      examples: [null],
    }),
    maxQuantity: Type.Optional(
      Type.Integer({
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The maximum quantity applicable for this price, represented as a string.',
        examples: [null],
      }),
    ),
    price: Type.Optional(
      Type.Number({
        description:
          'An object representing the price details for the entry. The specific structure of this object is not detailed in the specification.',
        examples: [null],
      }),
    ),
  },
  { ref: 'PriceUpdateEntry', examples: [null] },
)

export type PriceUpdateEntry = Static<typeof PriceUpdateEntrySchema>

export const PricingUpdateRequestSchema = Type.Object(
  {
    prices: Type.Array(PriceUpdateEntrySchema, {
      description:
        'An array of PriceUpdateEntry objects, each representing the pricing details for a product, including the currency code and amount.',
      examples: [null],
    }),
  },
  { ref: 'PricingUpdateRequest', examples: [null] },
)

export type PricingUpdateRequest = Static<typeof PricingUpdateRequestSchema>

export const PriceBookItemUpdateRequestSchema = Type.Object(
  {
    archived: Type.Optional(
      Type.Boolean({
        description: 'A boolean indicating whether the price book item is archived.',
        examples: [null],
      }),
    ),
    billingFrequency: Type.Optional(
      Type.Union(
        [
          Type.Literal('ANNUALLY'),
          Type.Literal('BIWEEKLY'),
          Type.Literal('MONTHLY'),
          Type.Literal('PER_FIVE_YEARS'),
          Type.Literal('PER_FOUR_YEARS'),
          Type.Literal('PER_SIX_MONTHS'),
          Type.Literal('PER_THREE_YEARS'),
          Type.Literal('PER_TWO_YEARS'),
          Type.Literal('QUARTERLY'),
          Type.Literal('WEEKLY'),
        ],
        {
          description:
            'An object specifying the frequency at which billing occurs for the price book item.',
          examples: [null],
        },
      ),
    ),
    billingPeriod: Type.Optional(
      Type.String({
        description:
          'An object specifying the period over which billing occurs for the price book item.',
        examples: [null],
      }),
    ),
    customProperties: Type.Record(Type.String(), Type.String({ examples: [null] }), {
      description:
        'A map of custom property names to their values, allowing for additional customization of the price book item.',
      examples: [null],
    }),
    pricing: Type.Optional(PricingUpdateRequestSchema),
    status: Type.Optional(
      Type.Union([Type.Literal('active'), Type.Literal('inactive')], {
        description: 'An object indicating the current status of the price book item.',
        examples: [null],
      }),
    ),
  },
  { ref: 'PriceBookItemUpdateRequest', examples: [null] },
)

export type PriceBookItemUpdateRequest = Static<typeof PriceBookItemUpdateRequestSchema>

export const PriceBookItemBatchUpdateInputSchema = Type.Object(
  {
    id: Type.String({
      description: 'The unique identifier for the price book item to be updated. It is a string.',
      examples: [null],
    }),
    properties: PriceBookItemUpdateRequestSchema,
  },
  { ref: 'PriceBookItemBatchUpdateInput', examples: [null] },
)

export type PriceBookItemBatchUpdateInput = Static<typeof PriceBookItemBatchUpdateInputSchema>

export const BatchInputPriceBookItemBatchUpdateInputSchema = Type.Object(
  {
    inputs: Type.Array(PriceBookItemBatchUpdateInputSchema, {
      description:
        'An array of objects, each representing a price book item to be updated. Each object must conform to the PriceBookItemBatchUpdateInput schema.',
      examples: [null],
    }),
  },
  { ref: 'BatchInputPriceBookItemBatchUpdateInput', examples: [null] },
)

export type BatchInputPriceBookItemBatchUpdateInput = Static<
  typeof BatchInputPriceBookItemBatchUpdateInputSchema
>

export const SimplePublicObjectIdSchema = Type.Object(
  {
    id: Type.String({
      description: 'The unique identifier for this object, represented as a string.',
      examples: ['430001'],
    }),
  },
  {
    ref: 'SimplePublicObjectId',
    description: 'Contains the Id of a Public Object',
    examples: [null],
  },
)

export type SimplePublicObjectId = Static<typeof SimplePublicObjectIdSchema>

export const BatchInputSimplePublicObjectIdSchema = Type.Object(
  {
    inputs: Type.Array(SimplePublicObjectIdSchema, {
      description:
        'An array of SimplePublicObjectId objects, each representing a unique identifier for a public object. This property is required and is used to specify the objects involved in the batch operation.',
      examples: [null],
    }),
  },
  {
    ref: 'BatchInputSimplePublicObjectId',
    description:
      'Represents a batch input payload containing a list of simple public object IDs. This component is used when performing batch operations on multiple objects within HubSpot.',
    examples: [null],
  },
)

export type BatchInputSimplePublicObjectId = Static<typeof BatchInputSimplePublicObjectIdSchema>

export const PriceEntrySchema = Type.Object(
  {
    currencyCode: Type.String({
      description: 'A string representing the currency in which the price is denominated.',
      examples: [null],
    }),
    maxQuantity: Type.Optional(
      Type.Integer({
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'A string specifying the maximum quantity for which this pricing entry is applicable.',
        examples: [null],
      }),
    ),
    price: Type.Number({
      description: 'A number indicating the price of the product or service.',
      examples: [null],
    }),
  },
  { ref: 'PriceEntry', examples: [null] },
)

export type PriceEntry = Static<typeof PriceEntrySchema>

export const PricingSchema = Type.Object(
  {
    prices: Type.Array(PriceEntrySchema, {
      description:
        'An array of price entries, each detailing the amount and currency for a specific pricing tier.',
      examples: [null],
    }),
    pricingModel: Type.Union(
      [
        Type.Literal('FLAT'),
        Type.Literal('GRADUATED'),
        Type.Literal('STAIRSTEP'),
        Type.Literal('VOLUME'),
      ],
      {
        description:
          "The type of pricing model applied, which can be one of the following: 'FLAT', 'GRADUATED', 'STAIRSTEP', or 'VOLUME'.",
        examples: [null],
      },
    ),
  },
  { ref: 'Pricing', examples: [null] },
)

export type Pricing = Static<typeof PricingSchema>

export const PriceBookItemResponseSchema = Type.Object(
  {
    archived: Type.Optional(
      Type.Boolean({
        description: 'A boolean indicating whether the price book item is archived.',
        examples: [null],
      }),
    ),
    archivedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date and time when the price book item was archived, in ISO 8601 format.',
        examples: [null],
      }),
    ),
    billingFrequency: Type.Optional(
      Type.Union(
        [
          Type.Literal('ANNUALLY'),
          Type.Literal('BIWEEKLY'),
          Type.Literal('MONTHLY'),
          Type.Literal('PER_FIVE_YEARS'),
          Type.Literal('PER_FOUR_YEARS'),
          Type.Literal('PER_SIX_MONTHS'),
          Type.Literal('PER_THREE_YEARS'),
          Type.Literal('PER_TWO_YEARS'),
          Type.Literal('QUARTERLY'),
          Type.Literal('WEEKLY'),
        ],
        {
          description:
            "The frequency at which billing occurs for the price book item. Valid values include 'annually', 'biweekly', 'monthly', 'one_time', 'per_five_years', 'per_four_years', 'per_six_months', 'per_three_years', 'per_two_years', 'quarterly', and 'weekly'.",
          examples: [null],
        },
      ),
    ),
    billingPeriod: Type.Optional(
      Type.String({ description: 'The billing period for the price book item.', examples: [null] }),
    ),
    costOfGoodsSold: Type.Optional(
      Type.String({
        description: 'The cost of goods sold for the price book item.',
        examples: [null],
      }),
    ),
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date and time when the price book item was created, in ISO 8601 format.',
        examples: [null],
      }),
    ),
    customProperties: Type.Record(Type.String(), Type.String({ examples: [null] }), {
      description: 'A map of custom property names to their values for the price book item.',
      examples: [null],
    }),
    description: Type.Optional(
      Type.String({ description: 'A description of the price book item.', examples: [null] }),
    ),
    id: Type.String({
      description: 'The unique identifier for the price book item.',
      examples: [null],
    }),
    images: Type.Optional(
      Type.String({
        description: 'A string representing images associated with the price book item.',
        examples: [null],
      }),
    ),
    name: Type.Optional(
      Type.String({ description: 'The name of the price book item.', examples: [null] }),
    ),
    priceBookId: Type.Optional(
      Type.String({
        description: 'The unique identifier for the price book containing this item.',
        examples: [null],
      }),
    ),
    pricing: Type.Optional(PricingSchema),
    productClassification: Type.Optional(
      Type.Union([Type.Literal('BUNDLE'), Type.Literal('STANDALONE'), Type.Literal('VARIANT')], {
        description:
          "The classification of the product. Valid values include 'BUNDLE', 'STANDALONE', and 'VARIANT'.",
        examples: [null],
      }),
    ),
    productId: Type.String({
      description: 'The unique identifier for the product associated with the price book item.',
      examples: [null],
    }),
    productType: Type.Optional(
      Type.Union(
        [Type.Literal('INVENTORY'), Type.Literal('NON_INVENTORY'), Type.Literal('SERVICE')],
        {
          description:
            "The type of product. Valid values include 'INVENTORY', 'NON_INVENTORY', and 'SERVICE'.",
          examples: [null],
        },
      ),
    ),
    recurringBillingTerms: Type.Optional(
      Type.Union([Type.Literal('AUTOMATICALLY_RENEW'), Type.Literal('FIXED')], {
        description:
          "The terms of recurring billing for the price book item. Valid values include 'AUTOMATICALLY_RENEW' and 'FIXED'.",
        examples: [null],
      }),
    ),
    sku: Type.Optional(
      Type.String({
        description: 'The stock keeping unit (SKU) of the price book item.',
        examples: [null],
      }),
    ),
    status: Type.Optional(
      Type.Union([Type.Literal('active'), Type.Literal('inactive')], {
        description:
          "The current status of the price book item. Valid values include 'active' and 'inactive'.",
        examples: [null],
      }),
    ),
    taxCategory: Type.Optional(
      Type.String({ description: 'The tax category of the price book item.', examples: [null] }),
    ),
    updatedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The date and time when the price book item was last updated, in ISO 8601 format.',
        examples: [null],
      }),
    ),
    url: Type.Optional(
      Type.String({ description: 'A URL associated with the price book item.', examples: [null] }),
    ),
  },
  { ref: 'PriceBookItemResponse', examples: [null] },
)

export type PriceBookItemResponse = Static<typeof PriceBookItemResponseSchema>

export const BatchResponsePriceBookItemResponseSchema = Type.Object(
  {
    completedAt: Type.String({
      format: 'date-time',
      description: 'The date and time when the batch operation was completed, in ISO 8601 format.',
      examples: [null],
    }),
    links: Type.Optional(
      Type.Record(Type.String(), Type.String({ examples: [null] }), {
        description:
          'A map of link names to associated URIs providing additional information or actions related to the batch operation.',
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
    results: Type.Array(PriceBookItemResponseSchema, {
      description:
        'An array of PriceBookItemResponse objects representing the individual results of the batch operation.',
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
  { ref: 'BatchResponsePriceBookItemResponse', examples: [null] },
)

export type BatchResponsePriceBookItemResponse = Static<
  typeof BatchResponsePriceBookItemResponseSchema
>

export const ErrorDetailSchema = Type.Object(
  {
    code: Type.Optional(
      Type.String({
        description: 'The status code associated with the error detail.',
        examples: [null],
      }),
    ),
    context: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Array(Type.String({ examples: [null] }), { examples: [null] }),
        {
          description:
            'Context about the error condition, which may include additional information such as missing scopes or invalid property names.',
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
        'A human readable message describing the error along with remediation steps where appropriate. This is a required property.',
      examples: [null],
    }),
    subCategory: Type.Optional(
      Type.String({
        description: 'A specific category that contains more specific detail about the error.',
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
      description: 'A string specifying the category of the error.',
      examples: [null],
    }),
    context: Type.Record(
      Type.String(),
      Type.Array(Type.String({ examples: [null] }), { examples: [null] }),
      {
        description:
          'An object containing additional context about the error, with each key mapping to an array of strings.',
        examples: [null],
      },
    ),
    errors: Type.Array(ErrorDetailSchema, {
      description: 'An array of ErrorDetail objects providing further information about the error.',
      examples: [null],
    }),
    id: Type.Optional(
      Type.String({
        description: 'A string representing the unique identifier of the error.',
        examples: [null],
      }),
    ),
    links: Type.Record(Type.String(), Type.String({ examples: [null] }), {
      description:
        'An object mapping link names to URIs that provide documentation or remediation steps related to the error.',
      examples: [null],
    }),
    message: Type.String({
      description: 'A string containing a human-readable message that describes the error.',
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
          description: 'An object providing more specific details about the error category.',
          examples: [null],
        },
      ),
    ),
  },
  { ref: 'StandardError', description: 'Ye olde error', examples: [null] },
)

export type StandardError = Static<typeof StandardErrorSchema>

export const BatchResponsePriceBookItemResponseWithErrorsSchema = Type.Object(
  {
    completedAt: Type.String({
      format: 'date-time',
      description: 'The date and time when the batch operation was completed, in ISO 8601 format.',
      examples: [null],
    }),
    errors: Type.Optional(
      Type.Array(StandardErrorSchema, {
        description:
          'An array of errors encountered during the batch operation, each represented as a StandardError object.',
        examples: [null],
      }),
    ),
    links: Type.Optional(
      Type.Record(Type.String(), Type.String({ examples: [null] }), {
        description:
          'A map of link names to associated URIs, providing additional context or actions related to the batch operation.',
        examples: [null],
      }),
    ),
    numErrors: Type.Optional(
      Type.Integer({
        minimum: -2147483648,
        maximum: 2147483647,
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
    results: Type.Array(PriceBookItemResponseSchema, {
      description:
        'An array of results from the batch operation, each represented as a PriceBookItemResponse object.',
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
  { ref: 'BatchResponsePriceBookItemResponseWithErrors', examples: [null] },
)

export type BatchResponsePriceBookItemResponseWithErrors = Static<
  typeof BatchResponsePriceBookItemResponseWithErrorsSchema
>

export const BatchResponseSimplePublicObjectIdWithErrorsSchema = Type.Object(
  {
    completedAt: Type.String({ format: 'date-time', examples: [null] }),
    errors: Type.Optional(Type.Array(StandardErrorSchema, { examples: [null] })),
    links: Type.Optional(
      Type.Record(Type.String(), Type.String({ examples: [null] }), { examples: [null] }),
    ),
    numErrors: Type.Optional(
      Type.Integer({ minimum: -2147483648, maximum: 2147483647, examples: [null] }),
    ),
    requestedAt: Type.Optional(Type.String({ format: 'date-time', examples: [null] })),
    results: Type.Array(SimplePublicObjectIdSchema, { examples: [null] }),
    startedAt: Type.String({ format: 'date-time', examples: [null] }),
    status: Type.Union(
      [
        Type.Literal('CANCELED'),
        Type.Literal('COMPLETE'),
        Type.Literal('PENDING'),
        Type.Literal('PROCESSING'),
      ],
      { examples: [null] },
    ),
  },
  { ref: 'BatchResponseSimplePublicObjectIdWithErrors', examples: [null] },
)

export type BatchResponseSimplePublicObjectIdWithErrors = Static<
  typeof BatchResponseSimplePublicObjectIdWithErrorsSchema
>

export const NextPageSchema = Type.Object(
  {
    after: Type.String({
      description:
        'A string token used as a cursor for pagination to retrieve the next set of results.',
      examples: [null],
    }),
    link: Type.Optional(
      Type.String({
        description: 'A string URL that provides a direct link to the next page of results.',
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

export const CollectionResponsePriceBookItemResponseForwardPagingSchema = Type.Object(
  {
    paging: Type.Optional(ForwardPagingSchema),
    results: Type.Array(PriceBookItemResponseSchema, {
      description:
        'An array of price book items, each represented by a PriceBookItemResponse object.',
      examples: [null],
    }),
  },
  { ref: 'CollectionResponsePriceBookItemResponseForwardPaging', examples: [null] },
)

export type CollectionResponsePriceBookItemResponseForwardPaging = Static<
  typeof CollectionResponsePriceBookItemResponseForwardPagingSchema
>

export const PriceBookResponseSchema = Type.Object(
  {
    archived: Type.Optional(
      Type.Boolean({
        description: 'A boolean indicating whether this price book is archived.',
        examples: [null],
      }),
    ),
    archivedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date and time when this price book was archived.',
        examples: [null],
      }),
    ),
    autoAssignmentEnabled: Type.Boolean({
      description:
        'Indicates whether auto-assignment is enabled for the price book. A boolean value.',
      examples: [null],
    }),
    countOfIncludedProducts: Type.Integer({
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The number of products included in this price book.',
      examples: [null],
    }),
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date and time when this price book was created.',
        examples: [null],
      }),
    ),
    customProperties: Type.Record(Type.String(), Type.String({ examples: [null] }), {
      description: 'A map of custom property names to their values for this price book.',
      examples: [null],
    }),
    description: Type.Optional(
      Type.String({ description: 'A description of the price book.', examples: [null] }),
    ),
    id: Type.String({
      description: 'The unique identifier for this price book.',
      examples: [null],
    }),
    name: Type.Optional(
      Type.String({ description: 'The name of the price book.', examples: [null] }),
    ),
    status: Type.Union([Type.Literal('ACTIVE'), Type.Literal('INACTIVE')], {
      description:
        "The current status of the price book. Valid values include 'ACTIVE' and 'INACTIVE'.",
      examples: [null],
    }),
    supportedCurrencies: Type.Array(Type.String({ examples: [null] }), {
      description: 'An array of currency codes that this price book supports.',
      examples: [null],
    }),
    updatedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date and time when this price book was last updated.',
        examples: [null],
      }),
    ),
  },
  { ref: 'PriceBookResponse', examples: [null] },
)

export type PriceBookResponse = Static<typeof PriceBookResponseSchema>

export const CollectionResponsePriceBookResponseForwardPagingSchema = Type.Object(
  {
    paging: Type.Optional(ForwardPagingSchema),
    results: Type.Array(PriceBookResponseSchema, {
      description:
        'An array of price book objects, each represented by the PriceBookResponse schema.',
      examples: [null],
    }),
  },
  { ref: 'CollectionResponsePriceBookResponseForwardPaging', examples: [null] },
)

export type CollectionResponsePriceBookResponseForwardPaging = Static<
  typeof CollectionResponsePriceBookResponseForwardPagingSchema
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
            'An object providing context about the error condition. It contains additional properties, each being an array of strings.',
          examples: ['{invalidPropertyName=[propertyValue], missingScopes=[scope1, scope2]}'],
        },
      ),
    ),
    correlationId: Type.String({
      format: 'uuid',
      description:
        'A unique identifier for the request, represented as a UUID string. Include this value with any error reports or support tickets.',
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
          'An object that maps link names to associated URIs containing documentation about the error or recommended remediation steps. Each property is a string.',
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

export const PriceBookCreateRequestSchema = Type.Object(
  {
    customProperties: Type.Record(Type.String(), Type.String({ examples: [null] }), {
      description:
        'An object containing custom properties for the price book. Each property is a key-value pair where the key is a string and the value is also a string. This is a required property.',
      examples: [null],
    }),
    description: Type.Optional(
      Type.String({
        description: 'A description of the price book. This is an optional string property.',
        examples: [null],
      }),
    ),
    name: Type.String({
      description: 'The name of the price book. It is a required string property.',
      examples: [null],
    }),
    supportedCurrencies: Type.Array(Type.String({ examples: [null] }), {
      description:
        'An array of strings representing the currencies supported by the price book. This is a required property.',
      examples: [null],
    }),
  },
  { ref: 'PriceBookCreateRequest', examples: [null] },
)

export type PriceBookCreateRequest = Static<typeof PriceBookCreateRequestSchema>

export const PriceBookUpdateRequestSchema = Type.Object(
  {
    customProperties: Type.Record(Type.String(), Type.String({ examples: [null] }), {
      description:
        'An object containing custom properties for the price book, where each key is a property name and the value is a string.',
      examples: [null],
    }),
    description: Type.Optional(
      Type.String({
        description: 'An object representing the description of the price book to be updated.',
        examples: [null],
      }),
    ),
    name: Type.Optional(
      Type.String({
        description: 'An object representing the name of the price book to be updated.',
        examples: [null],
      }),
    ),
    supportedCurrencies: Type.Optional(
      Type.Array(Type.String({ examples: [null] }), {
        description: 'An array of strings representing the currencies supported by the price book.',
        examples: [null],
      }),
    ),
  },
  { ref: 'PriceBookUpdateRequest', examples: [null] },
)

export type PriceBookUpdateRequest = Static<typeof PriceBookUpdateRequestSchema>

export const PriceBookValidateResponseSchema = Type.Object(
  {
    errors: Type.Array(ErrorDetailSchema, {
      description:
        'An array of ErrorDetail objects providing information about any errors encountered during validation.',
      examples: [null],
    }),
    isValid: Type.Boolean({
      description: 'A boolean indicating whether the price book is valid.',
      examples: [null],
    }),
  },
  { ref: 'PriceBookValidateResponse', examples: [null] },
)

export type PriceBookValidateResponse = Static<typeof PriceBookValidateResponseSchema>

export const DeveloperHapikeySecurityScheme = { type: 'apiKey', name: 'hapikey', in: 'query' }
export const Oauth2SecurityScheme = {
  type: 'oauth2',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://app.hubspot.com/oauth/authorize',
      tokenUrl: 'https://api.hubapi.com/oauth/v1/token',
      scopes: {
        'cpq.price_books.read': '',
        'cpq.price_books.write': '',
        'crm.objects.products.read': '',
        'e-commerce': '',
      },
    },
  },
  'x-hubspot-app-availability': {
    'cpq.price_books.read': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'cpq.price_books.write': { portal: ['public', 'private'], developer: false },
    'crm.objects.products.read': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'e-commerce': { portal: ['public', 'private'], developer: false },
  },
}

export const ErrorResponse = {
  description: 'An error occurred.',
  content: { '*/*': { schema: resolver(toStandardSchemaV1(ErrorSchema)), example: null } },
}
