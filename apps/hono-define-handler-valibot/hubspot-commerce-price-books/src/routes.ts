import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const PriceBookAddProductRequestSchema = v.pipe(
  v.object({
    productId: v.pipe(
      v.string(),
      v.description(
        'The unique identifier of the product to be added to the price book. It is a string and is required.',
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type PriceBookAddProductRequest = v.InferOutput<typeof PriceBookAddProductRequestSchema>

export const BatchInputPriceBookAddProductRequestSchema = v.pipe(
  v.object({
    inputs: v.pipe(
      v.array(PriceBookAddProductRequestSchema),
      v.description(
        'An array of PriceBookAddProductRequest objects, each representing a product to be added to the price book. This property is required.',
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type BatchInputPriceBookAddProductRequest = v.InferOutput<
  typeof BatchInputPriceBookAddProductRequestSchema
>

export const PriceUpdateEntrySchema = v.pipe(
  v.object({
    currencyCode: v.pipe(
      v.string(),
      v.description('The currency code for the price, represented as a string.'),
      v.metadata({ examples: [null] }),
    ),
    maxQuantity: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The maximum quantity applicable for this price, represented as a string.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    price: v.optional(
      v.pipe(
        v.number(),
        v.description(
          'An object representing the price details for the entry. The specific structure of this object is not detailed in the specification.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type PriceUpdateEntry = v.InferOutput<typeof PriceUpdateEntrySchema>

export const PricingUpdateRequestSchema = v.pipe(
  v.object({
    prices: v.pipe(
      v.array(PriceUpdateEntrySchema),
      v.description(
        'An array of PriceUpdateEntry objects, each representing the pricing details for a product, including the currency code and amount.',
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type PricingUpdateRequest = v.InferOutput<typeof PricingUpdateRequestSchema>

export const PriceBookItemUpdateRequestSchema = v.pipe(
  v.object({
    archived: v.optional(
      v.pipe(
        v.boolean(),
        v.description('A boolean indicating whether the price book item is archived.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    billingFrequency: v.optional(
      v.pipe(
        v.picklist([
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
        ]),
        v.description(
          'An object specifying the frequency at which billing occurs for the price book item.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    billingPeriod: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'An object specifying the period over which billing occurs for the price book item.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    customProperties: v.pipe(
      v.record(v.string(), v.pipe(v.string(), v.metadata({ examples: [null] }))),
      v.description(
        'A map of custom property names to their values, allowing for additional customization of the price book item.',
      ),
      v.metadata({ examples: [null] }),
    ),
    pricing: v.optional(PricingUpdateRequestSchema),
    status: v.optional(
      v.pipe(
        v.picklist(['active', 'inactive']),
        v.description('An object indicating the current status of the price book item.'),
        v.metadata({ examples: [null] }),
      ),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type PriceBookItemUpdateRequest = v.InferOutput<typeof PriceBookItemUpdateRequestSchema>

export const PriceBookItemBatchUpdateInputSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.description('The unique identifier for the price book item to be updated. It is a string.'),
      v.metadata({ examples: [null] }),
    ),
    properties: PriceBookItemUpdateRequestSchema,
  }),
  v.metadata({ examples: [null] }),
)

export type PriceBookItemBatchUpdateInput = v.InferOutput<
  typeof PriceBookItemBatchUpdateInputSchema
>

export const BatchInputPriceBookItemBatchUpdateInputSchema = v.pipe(
  v.object({
    inputs: v.pipe(
      v.array(PriceBookItemBatchUpdateInputSchema),
      v.description(
        'An array of objects, each representing a price book item to be updated. Each object must conform to the PriceBookItemBatchUpdateInput schema.',
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type BatchInputPriceBookItemBatchUpdateInput = v.InferOutput<
  typeof BatchInputPriceBookItemBatchUpdateInputSchema
>

export const SimplePublicObjectIdSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.description('The unique identifier for this object, represented as a string.'),
      v.metadata({ examples: ['430001'] }),
    ),
  }),
  v.description('Contains the Id of a Public Object'),
  v.metadata({ examples: [null] }),
)

export type SimplePublicObjectId = v.InferOutput<typeof SimplePublicObjectIdSchema>

export const BatchInputSimplePublicObjectIdSchema = v.pipe(
  v.object({
    inputs: v.pipe(
      v.array(SimplePublicObjectIdSchema),
      v.description(
        'An array of SimplePublicObjectId objects, each representing a unique identifier for a public object. This property is required and is used to specify the objects involved in the batch operation.',
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.description(
    'Represents a batch input payload containing a list of simple public object IDs. This component is used when performing batch operations on multiple objects within HubSpot.',
  ),
  v.metadata({ examples: [null] }),
)

export type BatchInputSimplePublicObjectId = v.InferOutput<
  typeof BatchInputSimplePublicObjectIdSchema
>

export const PriceEntrySchema = v.pipe(
  v.object({
    currencyCode: v.pipe(
      v.string(),
      v.description('A string representing the currency in which the price is denominated.'),
      v.metadata({ examples: [null] }),
    ),
    maxQuantity: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'A string specifying the maximum quantity for which this pricing entry is applicable.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    price: v.pipe(
      v.number(),
      v.description('A number indicating the price of the product or service.'),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type PriceEntry = v.InferOutput<typeof PriceEntrySchema>

export const PricingSchema = v.pipe(
  v.object({
    prices: v.pipe(
      v.array(PriceEntrySchema),
      v.description(
        'An array of price entries, each detailing the amount and currency for a specific pricing tier.',
      ),
      v.metadata({ examples: [null] }),
    ),
    pricingModel: v.pipe(
      v.picklist(['FLAT', 'GRADUATED', 'STAIRSTEP', 'VOLUME']),
      v.description(
        "The type of pricing model applied, which can be one of the following: 'FLAT', 'GRADUATED', 'STAIRSTEP', or 'VOLUME'.",
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type Pricing = v.InferOutput<typeof PricingSchema>

export const PriceBookItemResponseSchema = v.pipe(
  v.object({
    archived: v.optional(
      v.pipe(
        v.boolean(),
        v.description('A boolean indicating whether the price book item is archived.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    archivedAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The date and time when the price book item was archived, in ISO 8601 format.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    billingFrequency: v.optional(
      v.pipe(
        v.picklist([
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
        ]),
        v.description(
          "The frequency at which billing occurs for the price book item. Valid values include 'annually', 'biweekly', 'monthly', 'one_time', 'per_five_years', 'per_four_years', 'per_six_months', 'per_three_years', 'per_two_years', 'quarterly', and 'weekly'.",
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    billingPeriod: v.optional(
      v.pipe(
        v.string(),
        v.description('The billing period for the price book item.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    costOfGoodsSold: v.optional(
      v.pipe(
        v.string(),
        v.description('The cost of goods sold for the price book item.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    createdAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The date and time when the price book item was created, in ISO 8601 format.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    customProperties: v.pipe(
      v.record(v.string(), v.pipe(v.string(), v.metadata({ examples: [null] }))),
      v.description('A map of custom property names to their values for the price book item.'),
      v.metadata({ examples: [null] }),
    ),
    description: v.optional(
      v.pipe(
        v.string(),
        v.description('A description of the price book item.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    id: v.pipe(
      v.string(),
      v.description('The unique identifier for the price book item.'),
      v.metadata({ examples: [null] }),
    ),
    images: v.optional(
      v.pipe(
        v.string(),
        v.description('A string representing images associated with the price book item.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    name: v.optional(
      v.pipe(
        v.string(),
        v.description('The name of the price book item.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    priceBookId: v.optional(
      v.pipe(
        v.string(),
        v.description('The unique identifier for the price book containing this item.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    pricing: v.optional(PricingSchema),
    productClassification: v.optional(
      v.pipe(
        v.picklist(['BUNDLE', 'STANDALONE', 'VARIANT']),
        v.description(
          "The classification of the product. Valid values include 'BUNDLE', 'STANDALONE', and 'VARIANT'.",
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    productId: v.pipe(
      v.string(),
      v.description('The unique identifier for the product associated with the price book item.'),
      v.metadata({ examples: [null] }),
    ),
    productType: v.optional(
      v.pipe(
        v.picklist(['INVENTORY', 'NON_INVENTORY', 'SERVICE']),
        v.description(
          "The type of product. Valid values include 'INVENTORY', 'NON_INVENTORY', and 'SERVICE'.",
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    recurringBillingTerms: v.optional(
      v.pipe(
        v.picklist(['AUTOMATICALLY_RENEW', 'FIXED']),
        v.description(
          "The terms of recurring billing for the price book item. Valid values include 'AUTOMATICALLY_RENEW' and 'FIXED'.",
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    sku: v.optional(
      v.pipe(
        v.string(),
        v.description('The stock keeping unit (SKU) of the price book item.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    status: v.optional(
      v.pipe(
        v.picklist(['active', 'inactive']),
        v.description(
          "The current status of the price book item. Valid values include 'active' and 'inactive'.",
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    taxCategory: v.optional(
      v.pipe(
        v.string(),
        v.description('The tax category of the price book item.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    updatedAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The date and time when the price book item was last updated, in ISO 8601 format.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    url: v.optional(
      v.pipe(
        v.string(),
        v.description('A URL associated with the price book item.'),
        v.metadata({ examples: [null] }),
      ),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type PriceBookItemResponse = v.InferOutput<typeof PriceBookItemResponseSchema>

export const BatchResponsePriceBookItemResponseSchema = v.pipe(
  v.object({
    completedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'The date and time when the batch operation was completed, in ISO 8601 format.',
      ),
      v.metadata({ examples: [null] }),
    ),
    links: v.optional(
      v.pipe(
        v.record(v.string(), v.pipe(v.string(), v.metadata({ examples: [null] }))),
        v.description(
          'A map of link names to associated URIs providing additional information or actions related to the batch operation.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    requestedAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The date and time when the batch operation was requested, in ISO 8601 format.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    results: v.pipe(
      v.array(PriceBookItemResponseSchema),
      v.description(
        'An array of PriceBookItemResponse objects representing the individual results of the batch operation.',
      ),
      v.metadata({ examples: [null] }),
    ),
    startedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date and time when the batch operation started, in ISO 8601 format.'),
      v.metadata({ examples: [null] }),
    ),
    status: v.pipe(
      v.picklist(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING']),
      v.description(
        "The current status of the batch operation. Valid values include 'PENDING', 'PROCESSING', 'CANCELED', and 'COMPLETE'.",
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type BatchResponsePriceBookItemResponse = v.InferOutput<
  typeof BatchResponsePriceBookItemResponseSchema
>

export const ErrorDetailSchema = v.pipe(
  v.object({
    code: v.optional(
      v.pipe(
        v.string(),
        v.description('The status code associated with the error detail.'),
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
        v.description(
          'Context about the error condition, which may include additional information such as missing scopes or invalid property names.',
        ),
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
        'A human readable message describing the error along with remediation steps where appropriate. This is a required property.',
      ),
      v.metadata({ examples: [null] }),
    ),
    subCategory: v.optional(
      v.pipe(
        v.string(),
        v.description('A specific category that contains more specific detail about the error.'),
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

export const StandardErrorSchema = v.pipe(
  v.object({
    category: v.pipe(
      v.string(),
      v.description('A string specifying the category of the error.'),
      v.metadata({ examples: [null] }),
    ),
    context: v.pipe(
      v.record(
        v.string(),
        v.pipe(
          v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
          v.metadata({ examples: [null] }),
        ),
      ),
      v.description(
        'An object containing additional context about the error, with each key mapping to an array of strings.',
      ),
      v.metadata({ examples: [null] }),
    ),
    errors: v.pipe(
      v.array(ErrorDetailSchema),
      v.description(
        'An array of ErrorDetail objects providing further information about the error.',
      ),
      v.metadata({ examples: [null] }),
    ),
    id: v.optional(
      v.pipe(
        v.string(),
        v.description('A string representing the unique identifier of the error.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    links: v.pipe(
      v.record(v.string(), v.pipe(v.string(), v.metadata({ examples: [null] }))),
      v.description(
        'An object mapping link names to URIs that provide documentation or remediation steps related to the error.',
      ),
      v.metadata({ examples: [null] }),
    ),
    message: v.pipe(
      v.string(),
      v.description('A string containing a human-readable message that describes the error.'),
      v.metadata({ examples: [null] }),
    ),
    status: v.pipe(
      v.string(),
      v.description('A string indicating the status of the error.'),
      v.metadata({ examples: [null] }),
    ),
    subCategory: v.optional(
      v.pipe(
        v.partial(v.object({})),
        v.description('An object providing more specific details about the error category.'),
        v.metadata({ examples: [null] }),
      ),
    ),
  }),
  v.description('Ye olde error'),
  v.metadata({ examples: [null] }),
)

export type StandardError = v.InferOutput<typeof StandardErrorSchema>

export const BatchResponsePriceBookItemResponseWithErrorsSchema = v.pipe(
  v.object({
    completedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'The date and time when the batch operation was completed, in ISO 8601 format.',
      ),
      v.metadata({ examples: [null] }),
    ),
    errors: v.optional(
      v.pipe(
        v.array(StandardErrorSchema),
        v.description(
          'An array of errors encountered during the batch operation, each represented as a StandardError object.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    links: v.optional(
      v.pipe(
        v.record(v.string(), v.pipe(v.string(), v.metadata({ examples: [null] }))),
        v.description(
          'A map of link names to associated URIs, providing additional context or actions related to the batch operation.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    numErrors: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The number of errors encountered during the batch operation.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    requestedAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The date and time when the batch operation was requested, in ISO 8601 format.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    results: v.pipe(
      v.array(PriceBookItemResponseSchema),
      v.description(
        'An array of results from the batch operation, each represented as a PriceBookItemResponse object.',
      ),
      v.metadata({ examples: [null] }),
    ),
    startedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date and time when the batch operation started, in ISO 8601 format.'),
      v.metadata({ examples: [null] }),
    ),
    status: v.pipe(
      v.picklist(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING']),
      v.description(
        "The current status of the batch operation. Valid values include 'PENDING', 'PROCESSING', 'CANCELED', and 'COMPLETE'.",
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type BatchResponsePriceBookItemResponseWithErrors = v.InferOutput<
  typeof BatchResponsePriceBookItemResponseWithErrorsSchema
>

export const BatchResponseSimplePublicObjectIdWithErrorsSchema = v.pipe(
  v.object({
    completedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ examples: [null] }),
    ),
    errors: v.optional(v.pipe(v.array(StandardErrorSchema), v.metadata({ examples: [null] }))),
    links: v.optional(
      v.pipe(
        v.record(v.string(), v.pipe(v.string(), v.metadata({ examples: [null] }))),
        v.metadata({ examples: [null] }),
      ),
    ),
    numErrors: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.metadata({ examples: [null] }),
      ),
    ),
    requestedAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    results: v.pipe(v.array(SimplePublicObjectIdSchema), v.metadata({ examples: [null] })),
    startedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ examples: [null] }),
    ),
    status: v.pipe(
      v.picklist(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING']),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type BatchResponseSimplePublicObjectIdWithErrors = v.InferOutput<
  typeof BatchResponseSimplePublicObjectIdWithErrorsSchema
>

export const NextPageSchema = v.pipe(
  v.object({
    after: v.pipe(
      v.string(),
      v.description(
        'A string token used as a cursor for pagination to retrieve the next set of results.',
      ),
      v.metadata({ examples: [null] }),
    ),
    link: v.optional(
      v.pipe(
        v.string(),
        v.description('A string URL that provides a direct link to the next page of results.'),
        v.metadata({ examples: [null] }),
      ),
    ),
  }),
  v.description(
    'Specifies the paging information needed to retrieve the next set of results in a paginated API response',
  ),
  v.metadata({ examples: [null] }),
)

export type NextPage = v.InferOutput<typeof NextPageSchema>

export const ForwardPagingSchema = v.pipe(
  v.partial(v.object({ next: NextPageSchema })),
  v.description(
    'Paging information for forward-only pagination. Contains the next page reference when more results are available; omitted or empty on the last page.',
  ),
  v.metadata({ examples: [null] }),
)

export type ForwardPaging = v.InferOutput<typeof ForwardPagingSchema>

export const CollectionResponsePriceBookItemResponseForwardPagingSchema = v.pipe(
  v.object({
    paging: v.optional(ForwardPagingSchema),
    results: v.pipe(
      v.array(PriceBookItemResponseSchema),
      v.description(
        'An array of price book items, each represented by a PriceBookItemResponse object.',
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type CollectionResponsePriceBookItemResponseForwardPaging = v.InferOutput<
  typeof CollectionResponsePriceBookItemResponseForwardPagingSchema
>

export const PriceBookResponseSchema = v.pipe(
  v.object({
    archived: v.optional(
      v.pipe(
        v.boolean(),
        v.description('A boolean indicating whether this price book is archived.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    archivedAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date and time when this price book was archived.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    autoAssignmentEnabled: v.pipe(
      v.boolean(),
      v.description(
        'Indicates whether auto-assignment is enabled for the price book. A boolean value.',
      ),
      v.metadata({ examples: [null] }),
    ),
    countOfIncludedProducts: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The number of products included in this price book.'),
      v.metadata({ examples: [null] }),
    ),
    createdAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date and time when this price book was created.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    customProperties: v.pipe(
      v.record(v.string(), v.pipe(v.string(), v.metadata({ examples: [null] }))),
      v.description('A map of custom property names to their values for this price book.'),
      v.metadata({ examples: [null] }),
    ),
    description: v.optional(
      v.pipe(
        v.string(),
        v.description('A description of the price book.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    id: v.pipe(
      v.string(),
      v.description('The unique identifier for this price book.'),
      v.metadata({ examples: [null] }),
    ),
    name: v.optional(
      v.pipe(
        v.string(),
        v.description('The name of the price book.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    status: v.pipe(
      v.picklist(['ACTIVE', 'INACTIVE']),
      v.description(
        "The current status of the price book. Valid values include 'ACTIVE' and 'INACTIVE'.",
      ),
      v.metadata({ examples: [null] }),
    ),
    supportedCurrencies: v.pipe(
      v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
      v.description('An array of currency codes that this price book supports.'),
      v.metadata({ examples: [null] }),
    ),
    updatedAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date and time when this price book was last updated.'),
        v.metadata({ examples: [null] }),
      ),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type PriceBookResponse = v.InferOutput<typeof PriceBookResponseSchema>

export const CollectionResponsePriceBookResponseForwardPagingSchema = v.pipe(
  v.object({
    paging: v.optional(ForwardPagingSchema),
    results: v.pipe(
      v.array(PriceBookResponseSchema),
      v.description(
        'An array of price book objects, each represented by the PriceBookResponse schema.',
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type CollectionResponsePriceBookResponseForwardPaging = v.InferOutput<
  typeof CollectionResponsePriceBookResponseForwardPagingSchema
>

export const ErrorSchema = v.pipe(
  v.object({
    category: v.pipe(
      v.string(),
      v.description('The error category, represented as a string.'),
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
        v.description(
          'An object providing context about the error condition. It contains additional properties, each being an array of strings.',
        ),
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
        'A unique identifier for the request, represented as a UUID string. Include this value with any error reports or support tickets.',
      ),
      v.metadata({ examples: ['aeb5f871-7f07-4993-9211-075dc63e7cbf'] }),
    ),
    errors: v.optional(
      v.pipe(
        v.array(ErrorDetailSchema),
        v.description(
          'An array providing further information about the error, with each item being an ErrorDetail object.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    links: v.optional(
      v.pipe(
        v.record(v.string(), v.pipe(v.string(), v.metadata({ examples: [null] }))),
        v.description(
          'An object that maps link names to associated URIs containing documentation about the error or recommended remediation steps. Each property is a string.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    message: v.pipe(
      v.string(),
      v.description(
        'A human readable message describing the error along with remediation steps where appropriate. It is a string.',
      ),
      v.metadata({ examples: ['An error occurred'] }),
    ),
    subCategory: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'A specific category that contains more specific detail about the error, represented as a string.',
        ),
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

export const PriceBookCreateRequestSchema = v.pipe(
  v.object({
    customProperties: v.pipe(
      v.record(v.string(), v.pipe(v.string(), v.metadata({ examples: [null] }))),
      v.description(
        'An object containing custom properties for the price book. Each property is a key-value pair where the key is a string and the value is also a string. This is a required property.',
      ),
      v.metadata({ examples: [null] }),
    ),
    description: v.optional(
      v.pipe(
        v.string(),
        v.description('A description of the price book. This is an optional string property.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    name: v.pipe(
      v.string(),
      v.description('The name of the price book. It is a required string property.'),
      v.metadata({ examples: [null] }),
    ),
    supportedCurrencies: v.pipe(
      v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
      v.description(
        'An array of strings representing the currencies supported by the price book. This is a required property.',
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type PriceBookCreateRequest = v.InferOutput<typeof PriceBookCreateRequestSchema>

export const PriceBookUpdateRequestSchema = v.pipe(
  v.object({
    customProperties: v.pipe(
      v.record(v.string(), v.pipe(v.string(), v.metadata({ examples: [null] }))),
      v.description(
        'An object containing custom properties for the price book, where each key is a property name and the value is a string.',
      ),
      v.metadata({ examples: [null] }),
    ),
    description: v.optional(
      v.pipe(
        v.string(),
        v.description('An object representing the description of the price book to be updated.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    name: v.optional(
      v.pipe(
        v.string(),
        v.description('An object representing the name of the price book to be updated.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    supportedCurrencies: v.optional(
      v.pipe(
        v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        v.description(
          'An array of strings representing the currencies supported by the price book.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type PriceBookUpdateRequest = v.InferOutput<typeof PriceBookUpdateRequestSchema>

export const PriceBookValidateResponseSchema = v.pipe(
  v.object({
    errors: v.pipe(
      v.array(ErrorDetailSchema),
      v.description(
        'An array of ErrorDetail objects providing information about any errors encountered during validation.',
      ),
      v.metadata({ examples: [null] }),
    ),
    isValid: v.pipe(
      v.boolean(),
      v.description('A boolean indicating whether the price book is valid.'),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type PriceBookValidateResponse = v.InferOutput<typeof PriceBookValidateResponseSchema>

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
  query: v.partial(
    v.object({
      after: v.pipe(v.string(), v.metadata({ examples: [null] })),
      archived: v.pipe(
        v.pipe(
          v.string(),
          v.metadata({ type: 'boolean', examples: [null] }),
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        v.metadata({ examples: [null] }),
      ),
      limit: v.pipe(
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
  ),
  response: CollectionResponsePriceBookResponseForwardPagingSchema,
})

export const postCommercePriceBooks202609PriceBooksHandler = defineHandler({
  json: PriceBookCreateRequestSchema,
  response: PriceBookResponseSchema,
})

export const getCommercePriceBooks202609PriceBooksPriceBookIdHandler = defineHandler({
  param: v.object({
    priceBookId: v.pipe(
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
  query: v.partial(
    v.object({
      archived: v.pipe(
        v.pipe(
          v.string(),
          v.metadata({ type: 'boolean', examples: [null] }),
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
  ),
  response: PriceBookResponseSchema,
})

export const deleteCommercePriceBooks202609PriceBooksPriceBookIdHandler = defineHandler({
  param: v.object({
    priceBookId: v.pipe(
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

export const patchCommercePriceBooks202609PriceBooksPriceBookIdHandler = defineHandler({
  param: v.object({
    priceBookId: v.pipe(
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
  json: PriceBookUpdateRequestSchema,
  response: PriceBookResponseSchema,
})

export const postCommercePriceBooks202609PriceBooksPriceBookIdActivateHandler = defineHandler({
  param: v.object({
    priceBookId: v.pipe(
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
  response: PriceBookResponseSchema,
})

export const postCommercePriceBooks202609PriceBooksPriceBookIdDeactivateHandler = defineHandler({
  param: v.object({
    priceBookId: v.pipe(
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
  response: PriceBookResponseSchema,
})

export const getCommercePriceBooks202609PriceBooksPriceBookIdItemsHandler = defineHandler({
  param: v.object({
    priceBookId: v.pipe(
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
  query: v.partial(
    v.object({
      after: v.pipe(v.string(), v.metadata({ examples: [null] })),
      limit: v.pipe(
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
      properties: v.pipe(
        v.pipe(
          v.unknown(),
          v.metadata({
            type: 'array',
            items: { type: 'string', examples: [null] },
            examples: [null],
          }),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
  ),
  response: CollectionResponsePriceBookItemResponseForwardPagingSchema,
})

export const postCommercePriceBooks202609PriceBooksPriceBookIdItemsHandler = defineHandler({
  param: v.object({
    priceBookId: v.pipe(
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
  json: PriceBookAddProductRequestSchema,
  response: PriceBookItemResponseSchema,
})

export const postCommercePriceBooks202609PriceBooksPriceBookIdItemsBatchArchiveHandler =
  defineHandler({
    param: v.object({
      priceBookId: v.pipe(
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
    json: BatchInputSimplePublicObjectIdSchema,
    response: BatchResponseSimplePublicObjectIdWithErrorsSchema,
  })

export const postCommercePriceBooks202609PriceBooksPriceBookIdItemsBatchCreateHandler =
  defineHandler({
    param: v.object({
      priceBookId: v.pipe(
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
    json: BatchInputPriceBookAddProductRequestSchema,
    response: v.union([
      BatchResponsePriceBookItemResponseSchema,
      BatchResponsePriceBookItemResponseWithErrorsSchema,
    ]),
  })

export const postCommercePriceBooks202609PriceBooksPriceBookIdItemsBatchUpdateHandler =
  defineHandler({
    param: v.object({
      priceBookId: v.pipe(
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
    json: BatchInputPriceBookItemBatchUpdateInputSchema,
    response: v.union([
      BatchResponsePriceBookItemResponseSchema,
      BatchResponsePriceBookItemResponseWithErrorsSchema,
    ]),
  })

export const getCommercePriceBooks202609PriceBooksPriceBookIdItemsPriceBookItemIdHandler =
  defineHandler({
    param: v.object({
      priceBookId: v.pipe(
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
      priceBookItemId: v.pipe(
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
    query: v.partial(
      v.object({
        archived: v.pipe(
          v.pipe(
            v.string(),
            v.metadata({ type: 'boolean', examples: [null] }),
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
          ),
          v.metadata({ examples: [null] }),
        ),
        properties: v.pipe(
          v.pipe(
            v.unknown(),
            v.metadata({
              type: 'array',
              items: { type: 'string', examples: [null] },
              examples: [null],
            }),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
          ),
          v.metadata({ examples: [null] }),
        ),
      }),
    ),
    response: PriceBookItemResponseSchema,
  })

export const deleteCommercePriceBooks202609PriceBooksPriceBookIdItemsPriceBookItemIdHandler =
  defineHandler({
    param: v.object({
      priceBookId: v.pipe(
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
      priceBookItemId: v.pipe(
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

export const patchCommercePriceBooks202609PriceBooksPriceBookIdItemsPriceBookItemIdHandler =
  defineHandler({
    param: v.object({
      priceBookId: v.pipe(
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
      priceBookItemId: v.pipe(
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
    query: v.partial(
      v.object({
        archived: v.pipe(
          v.pipe(
            v.string(),
            v.metadata({ type: 'boolean', examples: [null] }),
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
          ),
          v.metadata({ examples: [null] }),
        ),
      }),
    ),
    json: PriceBookItemUpdateRequestSchema,
    response: PriceBookItemResponseSchema,
  })

export const postCommercePriceBooks202609PriceBooksPriceBookIdValidateHandler = defineHandler({
  param: v.object({
    priceBookId: v.pipe(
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
  response: PriceBookValidateResponseSchema,
})
