import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const PriceBookAddProductRequestSchema = type({
  productId: type('string').describe(
    'The unique identifier of the product to be added to the price book. It is a string and is required.',
  ),
})

export type PriceBookAddProductRequest = typeof PriceBookAddProductRequestSchema.infer

export const BatchInputPriceBookAddProductRequestSchema = type({
  inputs: type(PriceBookAddProductRequestSchema)
    .array()
    .describe(
      'An array of PriceBookAddProductRequest objects, each representing a product to be added to the price book. This property is required.',
    ),
})

export type BatchInputPriceBookAddProductRequest =
  typeof BatchInputPriceBookAddProductRequestSchema.infer

export const PriceUpdateEntrySchema = type({
  currencyCode: type('string').describe(
    'The currency code for the price, represented as a string.',
  ),
  'maxQuantity?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum quantity applicable for this price, represented as a string.',
  ),
  'price?': type('number').describe(
    'An object representing the price details for the entry. The specific structure of this object is not detailed in the specification.',
  ),
})

export type PriceUpdateEntry = typeof PriceUpdateEntrySchema.infer

export const PricingUpdateRequestSchema = type({
  prices: type(PriceUpdateEntrySchema)
    .array()
    .describe(
      'An array of PriceUpdateEntry objects, each representing the pricing details for a product, including the currency code and amount.',
    ),
})

export type PricingUpdateRequest = typeof PricingUpdateRequestSchema.infer

export const PriceBookItemUpdateRequestSchema = type({
  'archived?': type('boolean').describe(
    'A boolean indicating whether the price book item is archived.',
  ),
  'billingFrequency?': type(
    "'ANNUALLY' | 'BIWEEKLY' | 'MONTHLY' | 'PER_FIVE_YEARS' | 'PER_FOUR_YEARS' | 'PER_SIX_MONTHS' | 'PER_THREE_YEARS' | 'PER_TWO_YEARS' | 'QUARTERLY' | 'WEEKLY'",
  ).describe('An object specifying the frequency at which billing occurs for the price book item.'),
  'billingPeriod?': type('string').describe(
    'An object specifying the period over which billing occurs for the price book item.',
  ),
  customProperties: type({ '[string]': 'string' }).describe(
    'A map of custom property names to their values, allowing for additional customization of the price book item.',
  ),
  'pricing?': PricingUpdateRequestSchema,
  'status?': type("'active' | 'inactive'").describe(
    'An object indicating the current status of the price book item.',
  ),
})

export type PriceBookItemUpdateRequest = typeof PriceBookItemUpdateRequestSchema.infer

export const PriceBookItemBatchUpdateInputSchema = type({
  id: type('string').describe(
    'The unique identifier for the price book item to be updated. It is a string.',
  ),
  properties: PriceBookItemUpdateRequestSchema,
})

export type PriceBookItemBatchUpdateInput = typeof PriceBookItemBatchUpdateInputSchema.infer

export const BatchInputPriceBookItemBatchUpdateInputSchema = type({
  inputs: type(PriceBookItemBatchUpdateInputSchema)
    .array()
    .describe(
      'An array of objects, each representing a price book item to be updated. Each object must conform to the PriceBookItemBatchUpdateInput schema.',
    ),
})

export type BatchInputPriceBookItemBatchUpdateInput =
  typeof BatchInputPriceBookItemBatchUpdateInputSchema.infer

export const SimplePublicObjectIdSchema = type({
  id: type('string').describe('The unique identifier for this object, represented as a string.'),
}).describe('Contains the Id of a Public Object')

export type SimplePublicObjectId = typeof SimplePublicObjectIdSchema.infer

export const BatchInputSimplePublicObjectIdSchema = type({
  inputs: type(SimplePublicObjectIdSchema)
    .array()
    .describe(
      'An array of SimplePublicObjectId objects, each representing a unique identifier for a public object. This property is required and is used to specify the objects involved in the batch operation.',
    ),
}).describe(
  'Represents a batch input payload containing a list of simple public object IDs. This component is used when performing batch operations on multiple objects within HubSpot.',
)

export type BatchInputSimplePublicObjectId = typeof BatchInputSimplePublicObjectIdSchema.infer

export const PriceEntrySchema = type({
  currencyCode: type('string').describe(
    'A string representing the currency in which the price is denominated.',
  ),
  'maxQuantity?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'A string specifying the maximum quantity for which this pricing entry is applicable.',
  ),
  price: type('number').describe('A number indicating the price of the product or service.'),
})

export type PriceEntry = typeof PriceEntrySchema.infer

export const PricingSchema = type({
  prices: type(PriceEntrySchema)
    .array()
    .describe(
      'An array of price entries, each detailing the amount and currency for a specific pricing tier.',
    ),
  pricingModel: type("'FLAT' | 'GRADUATED' | 'STAIRSTEP' | 'VOLUME'").describe(
    "The type of pricing model applied, which can be one of the following: 'FLAT', 'GRADUATED', 'STAIRSTEP', or 'VOLUME'.",
  ),
})

export type Pricing = typeof PricingSchema.infer

export const PriceBookItemResponseSchema = type({
  'archived?': type('boolean').describe(
    'A boolean indicating whether the price book item is archived.',
  ),
  'archivedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the price book item was archived, in ISO 8601 format.'),
  'billingFrequency?': type(
    "'ANNUALLY' | 'BIWEEKLY' | 'MONTHLY' | 'PER_FIVE_YEARS' | 'PER_FOUR_YEARS' | 'PER_SIX_MONTHS' | 'PER_THREE_YEARS' | 'PER_TWO_YEARS' | 'QUARTERLY' | 'WEEKLY'",
  ).describe(
    "The frequency at which billing occurs for the price book item. Valid values include 'annually', 'biweekly', 'monthly', 'one_time', 'per_five_years', 'per_four_years', 'per_six_months', 'per_three_years', 'per_two_years', 'quarterly', and 'weekly'.",
  ),
  'billingPeriod?': type('string').describe('The billing period for the price book item.'),
  'costOfGoodsSold?': type('string').describe('The cost of goods sold for the price book item.'),
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the price book item was created, in ISO 8601 format.'),
  customProperties: type({ '[string]': 'string' }).describe(
    'A map of custom property names to their values for the price book item.',
  ),
  'description?': type('string').describe('A description of the price book item.'),
  id: type('string').describe('The unique identifier for the price book item.'),
  'images?': type('string').describe(
    'A string representing images associated with the price book item.',
  ),
  'name?': type('string').describe('The name of the price book item.'),
  'priceBookId?': type('string').describe(
    'The unique identifier for the price book containing this item.',
  ),
  'pricing?': PricingSchema,
  'productClassification?': type("'BUNDLE' | 'STANDALONE' | 'VARIANT'").describe(
    "The classification of the product. Valid values include 'BUNDLE', 'STANDALONE', and 'VARIANT'.",
  ),
  productId: type('string').describe(
    'The unique identifier for the product associated with the price book item.',
  ),
  'productType?': type("'INVENTORY' | 'NON_INVENTORY' | 'SERVICE'").describe(
    "The type of product. Valid values include 'INVENTORY', 'NON_INVENTORY', and 'SERVICE'.",
  ),
  'recurringBillingTerms?': type("'AUTOMATICALLY_RENEW' | 'FIXED'").describe(
    "The terms of recurring billing for the price book item. Valid values include 'AUTOMATICALLY_RENEW' and 'FIXED'.",
  ),
  'sku?': type('string').describe('The stock keeping unit (SKU) of the price book item.'),
  'status?': type("'active' | 'inactive'").describe(
    "The current status of the price book item. Valid values include 'active' and 'inactive'.",
  ),
  'taxCategory?': type('string').describe('The tax category of the price book item.'),
  'updatedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the price book item was last updated, in ISO 8601 format.'),
  'url?': type('string').describe('A URL associated with the price book item.'),
})

export type PriceBookItemResponse = typeof PriceBookItemResponseSchema.infer

export const BatchResponsePriceBookItemResponseSchema = type({
  completedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the batch operation was completed, in ISO 8601 format.'),
  'links?': type({ '[string]': 'string' }).describe(
    'A map of link names to associated URIs providing additional information or actions related to the batch operation.',
  ),
  'requestedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the batch operation was requested, in ISO 8601 format.'),
  results: type(PriceBookItemResponseSchema)
    .array()
    .describe(
      'An array of PriceBookItemResponse objects representing the individual results of the batch operation.',
    ),
  startedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the batch operation started, in ISO 8601 format.'),
  status: type("'CANCELED' | 'COMPLETE' | 'PENDING' | 'PROCESSING'").describe(
    "The current status of the batch operation. Valid values include 'PENDING', 'PROCESSING', 'CANCELED', and 'COMPLETE'.",
  ),
})

export type BatchResponsePriceBookItemResponse =
  typeof BatchResponsePriceBookItemResponseSchema.infer

export const ErrorDetailSchema = type({
  'code?': type('string').describe('The status code associated with the error detail.'),
  'context?': type({ '[string]': 'string[]' }).describe(
    'Context about the error condition, which may include additional information such as missing scopes or invalid property names.',
  ),
  'in?': type('string').describe(
    'The name of the field or parameter in which the error was found.',
  ),
  message: type('string').describe(
    'A human readable message describing the error along with remediation steps where appropriate. This is a required property.',
  ),
  'subCategory?': type('string').describe(
    'A specific category that contains more specific detail about the error.',
  ),
}).describe(
  'Represents detailed information about an error that occurred in the API. This component is used to provide additional context and specifics about errors, typically as part of an error response.',
)

export type ErrorDetail = typeof ErrorDetailSchema.infer

export const StandardErrorSchema = type({
  category: type('string').describe('A string specifying the category of the error.'),
  context: type({ '[string]': 'string[]' }).describe(
    'An object containing additional context about the error, with each key mapping to an array of strings.',
  ),
  errors: type(ErrorDetailSchema)
    .array()
    .describe('An array of ErrorDetail objects providing further information about the error.'),
  'id?': type('string').describe('A string representing the unique identifier of the error.'),
  links: type({ '[string]': 'string' }).describe(
    'An object mapping link names to URIs that provide documentation or remediation steps related to the error.',
  ),
  message: type('string').describe(
    'A string containing a human-readable message that describes the error.',
  ),
  status: type('string').describe('A string indicating the status of the error.'),
  'subCategory?': type({}).describe(
    'An object providing more specific details about the error category.',
  ),
}).describe('Ye olde error')

export type StandardError = typeof StandardErrorSchema.infer

export const BatchResponsePriceBookItemResponseWithErrorsSchema = type({
  completedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the batch operation was completed, in ISO 8601 format.'),
  'errors?': type(StandardErrorSchema)
    .array()
    .describe(
      'An array of errors encountered during the batch operation, each represented as a StandardError object.',
    ),
  'links?': type({ '[string]': 'string' }).describe(
    'A map of link names to associated URIs, providing additional context or actions related to the batch operation.',
  ),
  'numErrors?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of errors encountered during the batch operation.',
  ),
  'requestedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the batch operation was requested, in ISO 8601 format.'),
  results: type(PriceBookItemResponseSchema)
    .array()
    .describe(
      'An array of results from the batch operation, each represented as a PriceBookItemResponse object.',
    ),
  startedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the batch operation started, in ISO 8601 format.'),
  status: type("'CANCELED' | 'COMPLETE' | 'PENDING' | 'PROCESSING'").describe(
    "The current status of the batch operation. Valid values include 'PENDING', 'PROCESSING', 'CANCELED', and 'COMPLETE'.",
  ),
})

export type BatchResponsePriceBookItemResponseWithErrors =
  typeof BatchResponsePriceBookItemResponseWithErrorsSchema.infer

export const BatchResponseSimplePublicObjectIdWithErrorsSchema = type({
  completedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'errors?': type(StandardErrorSchema).array(),
  'links?': type({ '[string]': 'string' }),
  'numErrors?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'requestedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  results: type(SimplePublicObjectIdSchema).array(),
  startedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  status: "'CANCELED' | 'COMPLETE' | 'PENDING' | 'PROCESSING'",
})

export type BatchResponseSimplePublicObjectIdWithErrors =
  typeof BatchResponseSimplePublicObjectIdWithErrorsSchema.infer

export const NextPageSchema = type({
  after: type('string').describe(
    'A string token used as a cursor for pagination to retrieve the next set of results.',
  ),
  'link?': type('string').describe(
    'A string URL that provides a direct link to the next page of results.',
  ),
}).describe(
  'Specifies the paging information needed to retrieve the next set of results in a paginated API response',
)

export type NextPage = typeof NextPageSchema.infer

export const ForwardPagingSchema = type({ 'next?': NextPageSchema }).describe(
  'Paging information for forward-only pagination. Contains the next page reference when more results are available; omitted or empty on the last page.',
)

export type ForwardPaging = typeof ForwardPagingSchema.infer

export const CollectionResponsePriceBookItemResponseForwardPagingSchema = type({
  'paging?': ForwardPagingSchema,
  results: type(PriceBookItemResponseSchema)
    .array()
    .describe('An array of price book items, each represented by a PriceBookItemResponse object.'),
})

export type CollectionResponsePriceBookItemResponseForwardPaging =
  typeof CollectionResponsePriceBookItemResponseForwardPagingSchema.infer

export const PriceBookResponseSchema = type({
  'archived?': type('boolean').describe(
    'A boolean indicating whether this price book is archived.',
  ),
  'archivedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when this price book was archived.'),
  autoAssignmentEnabled: type('boolean').describe(
    'Indicates whether auto-assignment is enabled for the price book. A boolean value.',
  ),
  countOfIncludedProducts: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('The number of products included in this price book.'),
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when this price book was created.'),
  customProperties: type({ '[string]': 'string' }).describe(
    'A map of custom property names to their values for this price book.',
  ),
  'description?': type('string').describe('A description of the price book.'),
  id: type('string').describe('The unique identifier for this price book.'),
  'name?': type('string').describe('The name of the price book.'),
  status: type("'ACTIVE' | 'INACTIVE'").describe(
    "The current status of the price book. Valid values include 'ACTIVE' and 'INACTIVE'.",
  ),
  supportedCurrencies: type('string[]').describe(
    'An array of currency codes that this price book supports.',
  ),
  'updatedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when this price book was last updated.'),
})

export type PriceBookResponse = typeof PriceBookResponseSchema.infer

export const CollectionResponsePriceBookResponseForwardPagingSchema = type({
  'paging?': ForwardPagingSchema,
  results: type(PriceBookResponseSchema)
    .array()
    .describe('An array of price book objects, each represented by the PriceBookResponse schema.'),
})

export type CollectionResponsePriceBookResponseForwardPaging =
  typeof CollectionResponsePriceBookResponseForwardPagingSchema.infer

export const ErrorSchema = type({
  category: type('string').describe('The error category, represented as a string.'),
  'context?': type({ '[string]': 'string[]' }).describe(
    'An object providing context about the error condition. It contains additional properties, each being an array of strings.',
  ),
  correlationId: type('string.uuid').describe(
    'A unique identifier for the request, represented as a UUID string. Include this value with any error reports or support tickets.',
  ),
  'errors?': type(ErrorDetailSchema)
    .array()
    .describe(
      'An array providing further information about the error, with each item being an ErrorDetail object.',
    ),
  'links?': type({ '[string]': 'string' }).describe(
    'An object that maps link names to associated URIs containing documentation about the error or recommended remediation steps. Each property is a string.',
  ),
  message: type('string').describe(
    'A human readable message describing the error along with remediation steps where appropriate. It is a string.',
  ),
  'subCategory?': type('string').describe(
    'A specific category that contains more specific detail about the error, represented as a string.',
  ),
}).describe(
  'Represents an error response returned by the API when an operation fails. This component is used in various endpoints to provide detailed information about the error encountered.',
)

export type Error = typeof ErrorSchema.infer

export const PriceBookCreateRequestSchema = type({
  customProperties: type({ '[string]': 'string' }).describe(
    'An object containing custom properties for the price book. Each property is a key-value pair where the key is a string and the value is also a string. This is a required property.',
  ),
  'description?': type('string').describe(
    'A description of the price book. This is an optional string property.',
  ),
  name: type('string').describe('The name of the price book. It is a required string property.'),
  supportedCurrencies: type('string[]').describe(
    'An array of strings representing the currencies supported by the price book. This is a required property.',
  ),
})

export type PriceBookCreateRequest = typeof PriceBookCreateRequestSchema.infer

export const PriceBookUpdateRequestSchema = type({
  customProperties: type({ '[string]': 'string' }).describe(
    'An object containing custom properties for the price book, where each key is a property name and the value is a string.',
  ),
  'description?': type('string').describe(
    'An object representing the description of the price book to be updated.',
  ),
  'name?': type('string').describe(
    'An object representing the name of the price book to be updated.',
  ),
  'supportedCurrencies?': type('string[]').describe(
    'An array of strings representing the currencies supported by the price book.',
  ),
})

export type PriceBookUpdateRequest = typeof PriceBookUpdateRequestSchema.infer

export const PriceBookValidateResponseSchema = type({
  errors: type(ErrorDetailSchema)
    .array()
    .describe(
      'An array of ErrorDetail objects providing information about any errors encountered during validation.',
    ),
  isValid: type('boolean').describe('A boolean indicating whether the price book is valid.'),
})

export type PriceBookValidateResponse = typeof PriceBookValidateResponseSchema.infer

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
  content: { '*/*': { schema: ErrorSchema, example: null } },
}

export const getCommercePriceBooks202609PriceBooksHandler = defineHandler({
  query: {
    '~standard': type({
      'after?': 'string',
      'archived?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': CollectionResponsePriceBookResponseForwardPagingSchema['~standard'] },
})

export const postCommercePriceBooks202609PriceBooksHandler = defineHandler({
  json: { '~standard': PriceBookCreateRequestSchema['~standard'] },
  response: { '~standard': PriceBookResponseSchema['~standard'] },
})

export const getCommercePriceBooks202609PriceBooksPriceBookIdHandler = defineHandler({
  param: {
    '~standard': type({
      priceBookId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'archived?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': PriceBookResponseSchema['~standard'] },
})

export const deleteCommercePriceBooks202609PriceBooksPriceBookIdHandler = defineHandler({
  param: {
    '~standard': type({
      priceBookId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
})

export const patchCommercePriceBooks202609PriceBooksPriceBookIdHandler = defineHandler({
  param: {
    '~standard': type({
      priceBookId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  json: { '~standard': PriceBookUpdateRequestSchema['~standard'] },
  response: { '~standard': PriceBookResponseSchema['~standard'] },
})

export const postCommercePriceBooks202609PriceBooksPriceBookIdActivateHandler = defineHandler({
  param: {
    '~standard': type({
      priceBookId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': PriceBookResponseSchema['~standard'] },
})

export const postCommercePriceBooks202609PriceBooksPriceBookIdDeactivateHandler = defineHandler({
  param: {
    '~standard': type({
      priceBookId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': PriceBookResponseSchema['~standard'] },
})

export const getCommercePriceBooks202609PriceBooksPriceBookIdItemsHandler = defineHandler({
  param: {
    '~standard': type({
      priceBookId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'after?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'properties?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: {
    '~standard': CollectionResponsePriceBookItemResponseForwardPagingSchema['~standard'],
  },
})

export const postCommercePriceBooks202609PriceBooksPriceBookIdItemsHandler = defineHandler({
  param: {
    '~standard': type({
      priceBookId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  json: { '~standard': PriceBookAddProductRequestSchema['~standard'] },
  response: { '~standard': PriceBookItemResponseSchema['~standard'] },
})

export const postCommercePriceBooks202609PriceBooksPriceBookIdItemsBatchArchiveHandler =
  defineHandler({
    param: {
      '~standard': type({
        priceBookId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      })['~standard'],
    },
    json: { '~standard': BatchInputSimplePublicObjectIdSchema['~standard'] },
    response: { '~standard': BatchResponseSimplePublicObjectIdWithErrorsSchema['~standard'] },
  })

export const postCommercePriceBooks202609PriceBooksPriceBookIdItemsBatchCreateHandler =
  defineHandler({
    param: {
      '~standard': type({
        priceBookId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      })['~standard'],
    },
    json: { '~standard': BatchInputPriceBookAddProductRequestSchema['~standard'] },
    response: {
      '~standard': type(BatchResponsePriceBookItemResponseSchema).or(
        BatchResponsePriceBookItemResponseWithErrorsSchema,
      )['~standard'],
    },
  })

export const postCommercePriceBooks202609PriceBooksPriceBookIdItemsBatchUpdateHandler =
  defineHandler({
    param: {
      '~standard': type({
        priceBookId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      })['~standard'],
    },
    json: { '~standard': BatchInputPriceBookItemBatchUpdateInputSchema['~standard'] },
    response: {
      '~standard': type(BatchResponsePriceBookItemResponseSchema).or(
        BatchResponsePriceBookItemResponseWithErrorsSchema,
      )['~standard'],
    },
  })

export const getCommercePriceBooks202609PriceBooksPriceBookIdItemsPriceBookItemIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        priceBookId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        priceBookItemId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      })['~standard'],
    },
    query: {
      '~standard': type({
        'archived?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'properties?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      })['~standard'],
    },
    response: { '~standard': PriceBookItemResponseSchema['~standard'] },
  })

export const deleteCommercePriceBooks202609PriceBooksPriceBookIdItemsPriceBookItemIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        priceBookId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        priceBookItemId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      })['~standard'],
    },
  })

export const patchCommercePriceBooks202609PriceBooksPriceBookIdItemsPriceBookItemIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        priceBookId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        priceBookItemId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      })['~standard'],
    },
    query: {
      '~standard': type({
        'archived?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      })['~standard'],
    },
    json: { '~standard': PriceBookItemUpdateRequestSchema['~standard'] },
    response: { '~standard': PriceBookItemResponseSchema['~standard'] },
  })

export const postCommercePriceBooks202609PriceBooksPriceBookIdValidateHandler = defineHandler({
  param: {
    '~standard': type({
      priceBookId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': PriceBookValidateResponseSchema['~standard'] },
})
