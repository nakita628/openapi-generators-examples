import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const PriceBookAddProductRequestSchema = Schema.Struct({
  productId: Schema.String.annotate({
    description:
      'The unique identifier of the product to be added to the price book. It is a string and is required.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type PriceBookAddProductRequest = Schema.Schema.Type<typeof PriceBookAddProductRequestSchema>

export const BatchInputPriceBookAddProductRequestSchema = Schema.Struct({
  inputs: Schema.Array(PriceBookAddProductRequestSchema).annotate({
    description:
      'An array of PriceBookAddProductRequest objects, each representing a product to be added to the price book. This property is required.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type BatchInputPriceBookAddProductRequest = Schema.Schema.Type<
  typeof BatchInputPriceBookAddProductRequestSchema
>

export const PriceUpdateEntrySchema = Schema.Struct({
  currencyCode: Schema.String.annotate({
    description: 'The currency code for the price, represented as a string.',
    jsonSchemaExamples: [null],
  }),
  maxQuantity: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The maximum quantity applicable for this price, represented as a string.',
      jsonSchemaExamples: [null],
    }),
  ),
  price: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'An object representing the price details for the entry. The specific structure of this object is not detailed in the specification.',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({ jsonSchemaExamples: [null] })

export type PriceUpdateEntry = Schema.Schema.Type<typeof PriceUpdateEntrySchema>

export const PricingUpdateRequestSchema = Schema.Struct({
  prices: Schema.Array(PriceUpdateEntrySchema).annotate({
    description:
      'An array of PriceUpdateEntry objects, each representing the pricing details for a product, including the currency code and amount.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type PricingUpdateRequest = Schema.Schema.Type<typeof PricingUpdateRequestSchema>

export const PriceBookItemUpdateRequestSchema = Schema.Struct({
  archived: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'A boolean indicating whether the price book item is archived.',
      jsonSchemaExamples: [null],
    }),
  ),
  billingFrequency: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({
      description:
        'An object specifying the frequency at which billing occurs for the price book item.',
      jsonSchemaExamples: [null],
    }),
  ),
  billingPeriod: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An object specifying the period over which billing occurs for the price book item.',
      jsonSchemaExamples: [null],
    }),
  ),
  customProperties: Schema.Record(
    Schema.String,
    Schema.String.annotate({ jsonSchemaExamples: [null] }),
  ).annotate({
    description:
      'A map of custom property names to their values, allowing for additional customization of the price book item.',
    jsonSchemaExamples: [null],
  }),
  pricing: Schema.optionalKey(PricingUpdateRequestSchema),
  status: Schema.optionalKey(
    Schema.Literals(['active', 'inactive']).annotate({
      description: 'An object indicating the current status of the price book item.',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({ jsonSchemaExamples: [null] })

export type PriceBookItemUpdateRequest = Schema.Schema.Type<typeof PriceBookItemUpdateRequestSchema>

export const PriceBookItemBatchUpdateInputSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'The unique identifier for the price book item to be updated. It is a string.',
    jsonSchemaExamples: [null],
  }),
  properties: PriceBookItemUpdateRequestSchema,
}).annotate({ jsonSchemaExamples: [null] })

export type PriceBookItemBatchUpdateInput = Schema.Schema.Type<
  typeof PriceBookItemBatchUpdateInputSchema
>

export const BatchInputPriceBookItemBatchUpdateInputSchema = Schema.Struct({
  inputs: Schema.Array(PriceBookItemBatchUpdateInputSchema).annotate({
    description:
      'An array of objects, each representing a price book item to be updated. Each object must conform to the PriceBookItemBatchUpdateInput schema.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type BatchInputPriceBookItemBatchUpdateInput = Schema.Schema.Type<
  typeof BatchInputPriceBookItemBatchUpdateInputSchema
>

export const SimplePublicObjectIdSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'The unique identifier for this object, represented as a string.',
    jsonSchemaExamples: ['430001'],
  }),
}).annotate({ description: 'Contains the Id of a Public Object', jsonSchemaExamples: [null] })

export type SimplePublicObjectId = Schema.Schema.Type<typeof SimplePublicObjectIdSchema>

export const BatchInputSimplePublicObjectIdSchema = Schema.Struct({
  inputs: Schema.Array(SimplePublicObjectIdSchema).annotate({
    description:
      'An array of SimplePublicObjectId objects, each representing a unique identifier for a public object. This property is required and is used to specify the objects involved in the batch operation.',
    jsonSchemaExamples: [null],
  }),
}).annotate({
  description:
    'Represents a batch input payload containing a list of simple public object IDs. This component is used when performing batch operations on multiple objects within HubSpot.',
  jsonSchemaExamples: [null],
})

export type BatchInputSimplePublicObjectId = Schema.Schema.Type<
  typeof BatchInputSimplePublicObjectIdSchema
>

export const PriceEntrySchema = Schema.Struct({
  currencyCode: Schema.String.annotate({
    description: 'A string representing the currency in which the price is denominated.',
    jsonSchemaExamples: [null],
  }),
  maxQuantity: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'A string specifying the maximum quantity for which this pricing entry is applicable.',
      jsonSchemaExamples: [null],
    }),
  ),
  price: Schema.Number.annotate({
    description: 'A number indicating the price of the product or service.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type PriceEntry = Schema.Schema.Type<typeof PriceEntrySchema>

export const PricingSchema = Schema.Struct({
  prices: Schema.Array(PriceEntrySchema).annotate({
    description:
      'An array of price entries, each detailing the amount and currency for a specific pricing tier.',
    jsonSchemaExamples: [null],
  }),
  pricingModel: Schema.Literals(['FLAT', 'GRADUATED', 'STAIRSTEP', 'VOLUME']).annotate({
    description:
      "The type of pricing model applied, which can be one of the following: 'FLAT', 'GRADUATED', 'STAIRSTEP', or 'VOLUME'.",
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type Pricing = Schema.Schema.Type<typeof PricingSchema>

export const PriceBookItemResponseSchema = Schema.Struct({
  archived: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'A boolean indicating whether the price book item is archived.',
      jsonSchemaExamples: [null],
    }),
  ),
  archivedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The date and time when the price book item was archived, in ISO 8601 format.',
      jsonSchemaExamples: [null],
    }),
  ),
  billingFrequency: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({
      description:
        "The frequency at which billing occurs for the price book item. Valid values include 'annually', 'biweekly', 'monthly', 'one_time', 'per_five_years', 'per_four_years', 'per_six_months', 'per_three_years', 'per_two_years', 'quarterly', and 'weekly'.",
      jsonSchemaExamples: [null],
    }),
  ),
  billingPeriod: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The billing period for the price book item.',
      jsonSchemaExamples: [null],
    }),
  ),
  costOfGoodsSold: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The cost of goods sold for the price book item.',
      jsonSchemaExamples: [null],
    }),
  ),
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The date and time when the price book item was created, in ISO 8601 format.',
      jsonSchemaExamples: [null],
    }),
  ),
  customProperties: Schema.Record(
    Schema.String,
    Schema.String.annotate({ jsonSchemaExamples: [null] }),
  ).annotate({
    description: 'A map of custom property names to their values for the price book item.',
    jsonSchemaExamples: [null],
  }),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A description of the price book item.',
      jsonSchemaExamples: [null],
    }),
  ),
  id: Schema.String.annotate({
    description: 'The unique identifier for the price book item.',
    jsonSchemaExamples: [null],
  }),
  images: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string representing images associated with the price book item.',
      jsonSchemaExamples: [null],
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the price book item.',
      jsonSchemaExamples: [null],
    }),
  ),
  priceBookId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier for the price book containing this item.',
      jsonSchemaExamples: [null],
    }),
  ),
  pricing: Schema.optionalKey(PricingSchema),
  productClassification: Schema.optionalKey(
    Schema.Literals(['BUNDLE', 'STANDALONE', 'VARIANT']).annotate({
      description:
        "The classification of the product. Valid values include 'BUNDLE', 'STANDALONE', and 'VARIANT'.",
      jsonSchemaExamples: [null],
    }),
  ),
  productId: Schema.String.annotate({
    description: 'The unique identifier for the product associated with the price book item.',
    jsonSchemaExamples: [null],
  }),
  productType: Schema.optionalKey(
    Schema.Literals(['INVENTORY', 'NON_INVENTORY', 'SERVICE']).annotate({
      description:
        "The type of product. Valid values include 'INVENTORY', 'NON_INVENTORY', and 'SERVICE'.",
      jsonSchemaExamples: [null],
    }),
  ),
  recurringBillingTerms: Schema.optionalKey(
    Schema.Literals(['AUTOMATICALLY_RENEW', 'FIXED']).annotate({
      description:
        "The terms of recurring billing for the price book item. Valid values include 'AUTOMATICALLY_RENEW' and 'FIXED'.",
      jsonSchemaExamples: [null],
    }),
  ),
  sku: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The stock keeping unit (SKU) of the price book item.',
      jsonSchemaExamples: [null],
    }),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['active', 'inactive']).annotate({
      description:
        "The current status of the price book item. Valid values include 'active' and 'inactive'.",
      jsonSchemaExamples: [null],
    }),
  ),
  taxCategory: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The tax category of the price book item.',
      jsonSchemaExamples: [null],
    }),
  ),
  updatedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The date and time when the price book item was last updated, in ISO 8601 format.',
      jsonSchemaExamples: [null],
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A URL associated with the price book item.',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({ jsonSchemaExamples: [null] })

export type PriceBookItemResponse = Schema.Schema.Type<typeof PriceBookItemResponseSchema>

export const BatchResponsePriceBookItemResponseSchema = Schema.Struct({
  completedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The date and time when the batch operation was completed, in ISO 8601 format.',
    jsonSchemaExamples: [null],
  }),
  links: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
      description:
        'A map of link names to associated URIs providing additional information or actions related to the batch operation.',
      jsonSchemaExamples: [null],
    }),
  ),
  requestedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The date and time when the batch operation was requested, in ISO 8601 format.',
      jsonSchemaExamples: [null],
    }),
  ),
  results: Schema.Array(PriceBookItemResponseSchema).annotate({
    description:
      'An array of PriceBookItemResponse objects representing the individual results of the batch operation.',
    jsonSchemaExamples: [null],
  }),
  startedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The date and time when the batch operation started, in ISO 8601 format.',
    jsonSchemaExamples: [null],
  }),
  status: Schema.Literals(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING']).annotate({
    description:
      "The current status of the batch operation. Valid values include 'PENDING', 'PROCESSING', 'CANCELED', and 'COMPLETE'.",
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type BatchResponsePriceBookItemResponse = Schema.Schema.Type<
  typeof BatchResponsePriceBookItemResponseSchema
>

export const ErrorDetailSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The status code associated with the error detail.',
      jsonSchemaExamples: [null],
    }),
  ),
  context: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
        jsonSchemaExamples: [null],
      }),
    ).annotate({
      description:
        'Context about the error condition, which may include additional information such as missing scopes or invalid property names.',
      jsonSchemaExamples: ['{missingScopes=[scope1, scope2]}'],
    }),
  ),
  in: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the field or parameter in which the error was found.',
      jsonSchemaExamples: [null],
    }),
  ),
  message: Schema.String.annotate({
    description:
      'A human readable message describing the error along with remediation steps where appropriate. This is a required property.',
    jsonSchemaExamples: [null],
  }),
  subCategory: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A specific category that contains more specific detail about the error.',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({
  description:
    'Represents detailed information about an error that occurred in the API. This component is used to provide additional context and specifics about errors, typically as part of an error response.',
  jsonSchemaExamples: [null],
})

export type ErrorDetail = Schema.Schema.Type<typeof ErrorDetailSchema>

export const StandardErrorSchema = Schema.Struct({
  category: Schema.String.annotate({
    description: 'A string specifying the category of the error.',
    jsonSchemaExamples: [null],
  }),
  context: Schema.Record(
    Schema.String,
    Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
      jsonSchemaExamples: [null],
    }),
  ).annotate({
    description:
      'An object containing additional context about the error, with each key mapping to an array of strings.',
    jsonSchemaExamples: [null],
  }),
  errors: Schema.Array(ErrorDetailSchema).annotate({
    description: 'An array of ErrorDetail objects providing further information about the error.',
    jsonSchemaExamples: [null],
  }),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string representing the unique identifier of the error.',
      jsonSchemaExamples: [null],
    }),
  ),
  links: Schema.Record(
    Schema.String,
    Schema.String.annotate({ jsonSchemaExamples: [null] }),
  ).annotate({
    description:
      'An object mapping link names to URIs that provide documentation or remediation steps related to the error.',
    jsonSchemaExamples: [null],
  }),
  message: Schema.String.annotate({
    description: 'A string containing a human-readable message that describes the error.',
    jsonSchemaExamples: [null],
  }),
  status: Schema.String.annotate({
    description: 'A string indicating the status of the error.',
    jsonSchemaExamples: [null],
  }),
  subCategory: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: 'An object providing more specific details about the error category.',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({ description: 'Ye olde error', jsonSchemaExamples: [null] })

export type StandardError = Schema.Schema.Type<typeof StandardErrorSchema>

export const BatchResponsePriceBookItemResponseWithErrorsSchema = Schema.Struct({
  completedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The date and time when the batch operation was completed, in ISO 8601 format.',
    jsonSchemaExamples: [null],
  }),
  errors: Schema.optionalKey(
    Schema.Array(StandardErrorSchema).annotate({
      description:
        'An array of errors encountered during the batch operation, each represented as a StandardError object.',
      jsonSchemaExamples: [null],
    }),
  ),
  links: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
      description:
        'A map of link names to associated URIs, providing additional context or actions related to the batch operation.',
      jsonSchemaExamples: [null],
    }),
  ),
  numErrors: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The number of errors encountered during the batch operation.',
      jsonSchemaExamples: [null],
    }),
  ),
  requestedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The date and time when the batch operation was requested, in ISO 8601 format.',
      jsonSchemaExamples: [null],
    }),
  ),
  results: Schema.Array(PriceBookItemResponseSchema).annotate({
    description:
      'An array of results from the batch operation, each represented as a PriceBookItemResponse object.',
    jsonSchemaExamples: [null],
  }),
  startedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The date and time when the batch operation started, in ISO 8601 format.',
    jsonSchemaExamples: [null],
  }),
  status: Schema.Literals(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING']).annotate({
    description:
      "The current status of the batch operation. Valid values include 'PENDING', 'PROCESSING', 'CANCELED', and 'COMPLETE'.",
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type BatchResponsePriceBookItemResponseWithErrors = Schema.Schema.Type<
  typeof BatchResponsePriceBookItemResponseWithErrorsSchema
>

export const BatchResponseSimplePublicObjectIdWithErrorsSchema = Schema.Struct({
  completedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ jsonSchemaExamples: [null] }),
  errors: Schema.optionalKey(
    Schema.Array(StandardErrorSchema).annotate({ jsonSchemaExamples: [null] }),
  ),
  links: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
      jsonSchemaExamples: [null],
    }),
  ),
  numErrors: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [null] }),
  ),
  requestedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ jsonSchemaExamples: [null] }),
  ),
  results: Schema.Array(SimplePublicObjectIdSchema).annotate({ jsonSchemaExamples: [null] }),
  startedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ jsonSchemaExamples: [null] }),
  status: Schema.Literals(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING']).annotate({
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type BatchResponseSimplePublicObjectIdWithErrors = Schema.Schema.Type<
  typeof BatchResponseSimplePublicObjectIdWithErrorsSchema
>

export const NextPageSchema = Schema.Struct({
  after: Schema.String.annotate({
    description:
      'A string token used as a cursor for pagination to retrieve the next set of results.',
    jsonSchemaExamples: [null],
  }),
  link: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string URL that provides a direct link to the next page of results.',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({
  description:
    'Specifies the paging information needed to retrieve the next set of results in a paginated API response',
  jsonSchemaExamples: [null],
})

export type NextPage = Schema.Schema.Type<typeof NextPageSchema>

export const ForwardPagingSchema = Schema.Struct({
  next: Schema.optionalKey(NextPageSchema),
}).annotate({
  description:
    'Paging information for forward-only pagination. Contains the next page reference when more results are available; omitted or empty on the last page.',
  jsonSchemaExamples: [null],
})

export type ForwardPaging = Schema.Schema.Type<typeof ForwardPagingSchema>

export const CollectionResponsePriceBookItemResponseForwardPagingSchema = Schema.Struct({
  paging: Schema.optionalKey(ForwardPagingSchema),
  results: Schema.Array(PriceBookItemResponseSchema).annotate({
    description:
      'An array of price book items, each represented by a PriceBookItemResponse object.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type CollectionResponsePriceBookItemResponseForwardPaging = Schema.Schema.Type<
  typeof CollectionResponsePriceBookItemResponseForwardPagingSchema
>

export const PriceBookResponseSchema = Schema.Struct({
  archived: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'A boolean indicating whether this price book is archived.',
      jsonSchemaExamples: [null],
    }),
  ),
  archivedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The date and time when this price book was archived.',
      jsonSchemaExamples: [null],
    }),
  ),
  autoAssignmentEnabled: Schema.Boolean.annotate({
    description:
      'Indicates whether auto-assignment is enabled for the price book. A boolean value.',
    jsonSchemaExamples: [null],
  }),
  countOfIncludedProducts: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'The number of products included in this price book.',
    jsonSchemaExamples: [null],
  }),
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The date and time when this price book was created.',
      jsonSchemaExamples: [null],
    }),
  ),
  customProperties: Schema.Record(
    Schema.String,
    Schema.String.annotate({ jsonSchemaExamples: [null] }),
  ).annotate({
    description: 'A map of custom property names to their values for this price book.',
    jsonSchemaExamples: [null],
  }),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A description of the price book.',
      jsonSchemaExamples: [null],
    }),
  ),
  id: Schema.String.annotate({
    description: 'The unique identifier for this price book.',
    jsonSchemaExamples: [null],
  }),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the price book.',
      jsonSchemaExamples: [null],
    }),
  ),
  status: Schema.Literals(['ACTIVE', 'INACTIVE']).annotate({
    description:
      "The current status of the price book. Valid values include 'ACTIVE' and 'INACTIVE'.",
    jsonSchemaExamples: [null],
  }),
  supportedCurrencies: Schema.Array(
    Schema.String.annotate({ jsonSchemaExamples: [null] }),
  ).annotate({
    description: 'An array of currency codes that this price book supports.',
    jsonSchemaExamples: [null],
  }),
  updatedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The date and time when this price book was last updated.',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({ jsonSchemaExamples: [null] })

export type PriceBookResponse = Schema.Schema.Type<typeof PriceBookResponseSchema>

export const CollectionResponsePriceBookResponseForwardPagingSchema = Schema.Struct({
  paging: Schema.optionalKey(ForwardPagingSchema),
  results: Schema.Array(PriceBookResponseSchema).annotate({
    description:
      'An array of price book objects, each represented by the PriceBookResponse schema.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type CollectionResponsePriceBookResponseForwardPaging = Schema.Schema.Type<
  typeof CollectionResponsePriceBookResponseForwardPagingSchema
>

export const ErrorSchema = Schema.Struct({
  category: Schema.String.annotate({
    description: 'The error category, represented as a string.',
    jsonSchemaExamples: [null],
  }),
  context: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
        jsonSchemaExamples: [null],
      }),
    ).annotate({
      description:
        'An object providing context about the error condition. It contains additional properties, each being an array of strings.',
      jsonSchemaExamples: ['{invalidPropertyName=[propertyValue], missingScopes=[scope1, scope2]}'],
    }),
  ),
  correlationId: Schema.String.check(Schema.isUUID()).annotate({
    description:
      'A unique identifier for the request, represented as a UUID string. Include this value with any error reports or support tickets.',
    jsonSchemaExamples: ['aeb5f871-7f07-4993-9211-075dc63e7cbf'],
  }),
  errors: Schema.optionalKey(
    Schema.Array(ErrorDetailSchema).annotate({
      description:
        'An array providing further information about the error, with each item being an ErrorDetail object.',
      jsonSchemaExamples: [null],
    }),
  ),
  links: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
      description:
        'An object that maps link names to associated URIs containing documentation about the error or recommended remediation steps. Each property is a string.',
      jsonSchemaExamples: [null],
    }),
  ),
  message: Schema.String.annotate({
    description:
      'A human readable message describing the error along with remediation steps where appropriate. It is a string.',
    jsonSchemaExamples: ['An error occurred'],
  }),
  subCategory: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A specific category that contains more specific detail about the error, represented as a string.',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({
  description:
    'Represents an error response returned by the API when an operation fails. This component is used in various endpoints to provide detailed information about the error encountered.',
  jsonSchemaExamples: [
    {
      message: 'Invalid input (details will vary based on the error)',
      correlationId: 'aeb5f871-7f07-4993-9211-075dc63e7cbf',
      category: 'VALIDATION_ERROR',
      links: { 'knowledge-base': 'https://www.hubspot.com/products/service/knowledge-base' },
    },
  ],
})

export type Error = Schema.Schema.Type<typeof ErrorSchema>

export const PriceBookCreateRequestSchema = Schema.Struct({
  customProperties: Schema.Record(
    Schema.String,
    Schema.String.annotate({ jsonSchemaExamples: [null] }),
  ).annotate({
    description:
      'An object containing custom properties for the price book. Each property is a key-value pair where the key is a string and the value is also a string. This is a required property.',
    jsonSchemaExamples: [null],
  }),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A description of the price book. This is an optional string property.',
      jsonSchemaExamples: [null],
    }),
  ),
  name: Schema.String.annotate({
    description: 'The name of the price book. It is a required string property.',
    jsonSchemaExamples: [null],
  }),
  supportedCurrencies: Schema.Array(
    Schema.String.annotate({ jsonSchemaExamples: [null] }),
  ).annotate({
    description:
      'An array of strings representing the currencies supported by the price book. This is a required property.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type PriceBookCreateRequest = Schema.Schema.Type<typeof PriceBookCreateRequestSchema>

export const PriceBookUpdateRequestSchema = Schema.Struct({
  customProperties: Schema.Record(
    Schema.String,
    Schema.String.annotate({ jsonSchemaExamples: [null] }),
  ).annotate({
    description:
      'An object containing custom properties for the price book, where each key is a property name and the value is a string.',
    jsonSchemaExamples: [null],
  }),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'An object representing the description of the price book to be updated.',
      jsonSchemaExamples: [null],
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'An object representing the name of the price book to be updated.',
      jsonSchemaExamples: [null],
    }),
  ),
  supportedCurrencies: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
      description: 'An array of strings representing the currencies supported by the price book.',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({ jsonSchemaExamples: [null] })

export type PriceBookUpdateRequest = Schema.Schema.Type<typeof PriceBookUpdateRequestSchema>

export const PriceBookValidateResponseSchema = Schema.Struct({
  errors: Schema.Array(ErrorDetailSchema).annotate({
    description:
      'An array of ErrorDetail objects providing information about any errors encountered during validation.',
    jsonSchemaExamples: [null],
  }),
  isValid: Schema.Boolean.annotate({
    description: 'A boolean indicating whether the price book is valid.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type PriceBookValidateResponse = Schema.Schema.Type<typeof PriceBookValidateResponseSchema>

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
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      after: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
      archived: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [null] }),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32())
          .annotate({ jsonSchemaExamples: [null] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(CollectionResponsePriceBookResponseForwardPagingSchema),
})

export const postCommercePriceBooks202609PriceBooksHandler = defineHandler({
  json: Schema.toStandardSchemaV1(PriceBookCreateRequestSchema),
  response: Schema.toStandardSchemaV1(PriceBookResponseSchema),
})

export const getCommercePriceBooks202609PriceBooksPriceBookIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      priceBookId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ).annotate({ jsonSchemaExamples: [null] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      archived: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [null] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PriceBookResponseSchema),
})

export const deleteCommercePriceBooks202609PriceBooksPriceBookIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      priceBookId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ).annotate({ jsonSchemaExamples: [null] }),
    }),
  ),
})

export const patchCommercePriceBooks202609PriceBooksPriceBookIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      priceBookId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ).annotate({ jsonSchemaExamples: [null] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(PriceBookUpdateRequestSchema),
  response: Schema.toStandardSchemaV1(PriceBookResponseSchema),
})

export const postCommercePriceBooks202609PriceBooksPriceBookIdActivateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      priceBookId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ).annotate({ jsonSchemaExamples: [null] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(PriceBookResponseSchema),
})

export const postCommercePriceBooks202609PriceBooksPriceBookIdDeactivateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      priceBookId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ).annotate({ jsonSchemaExamples: [null] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(PriceBookResponseSchema),
})

export const getCommercePriceBooks202609PriceBooksPriceBookIdItemsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      priceBookId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ).annotate({ jsonSchemaExamples: [null] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      after: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32())
          .annotate({ jsonSchemaExamples: [null] }),
      ),
      properties: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] }))),
        ).annotate({ jsonSchemaExamples: [null] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(CollectionResponsePriceBookItemResponseForwardPagingSchema),
})

export const postCommercePriceBooks202609PriceBooksPriceBookIdItemsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      priceBookId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ).annotate({ jsonSchemaExamples: [null] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(PriceBookAddProductRequestSchema),
  response: Schema.toStandardSchemaV1(PriceBookItemResponseSchema),
})

export const postCommercePriceBooks202609PriceBooksPriceBookIdItemsBatchArchiveHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        priceBookId: Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ).annotate({ jsonSchemaExamples: [null] }),
      }),
    ),
    json: Schema.toStandardSchemaV1(BatchInputSimplePublicObjectIdSchema),
    response: Schema.toStandardSchemaV1(BatchResponseSimplePublicObjectIdWithErrorsSchema),
  })

export const postCommercePriceBooks202609PriceBooksPriceBookIdItemsBatchCreateHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        priceBookId: Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ).annotate({ jsonSchemaExamples: [null] }),
      }),
    ),
    json: Schema.toStandardSchemaV1(BatchInputPriceBookAddProductRequestSchema),
    response: Schema.toStandardSchemaV1(
      Schema.Union([
        BatchResponsePriceBookItemResponseSchema,
        BatchResponsePriceBookItemResponseWithErrorsSchema,
      ]),
    ),
  })

export const postCommercePriceBooks202609PriceBooksPriceBookIdItemsBatchUpdateHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        priceBookId: Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ).annotate({ jsonSchemaExamples: [null] }),
      }),
    ),
    json: Schema.toStandardSchemaV1(BatchInputPriceBookItemBatchUpdateInputSchema),
    response: Schema.toStandardSchemaV1(
      Schema.Union([
        BatchResponsePriceBookItemResponseSchema,
        BatchResponsePriceBookItemResponseWithErrorsSchema,
      ]),
    ),
  })

export const getCommercePriceBooks202609PriceBooksPriceBookIdItemsPriceBookItemIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        priceBookId: Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ).annotate({ jsonSchemaExamples: [null] }),
        priceBookItemId: Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ).annotate({ jsonSchemaExamples: [null] }),
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        archived: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [null] }),
        ),
        properties: Schema.optionalKey(
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] }))),
          ).annotate({ jsonSchemaExamples: [null] }),
        ),
      }),
    ),
    response: Schema.toStandardSchemaV1(PriceBookItemResponseSchema),
  })

export const deleteCommercePriceBooks202609PriceBooksPriceBookIdItemsPriceBookItemIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        priceBookId: Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ).annotate({ jsonSchemaExamples: [null] }),
        priceBookItemId: Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ).annotate({ jsonSchemaExamples: [null] }),
      }),
    ),
  })

export const patchCommercePriceBooks202609PriceBooksPriceBookIdItemsPriceBookItemIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        priceBookId: Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ).annotate({ jsonSchemaExamples: [null] }),
        priceBookItemId: Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ).annotate({ jsonSchemaExamples: [null] }),
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        archived: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [null] }),
        ),
      }),
    ),
    json: Schema.toStandardSchemaV1(PriceBookItemUpdateRequestSchema),
    response: Schema.toStandardSchemaV1(PriceBookItemResponseSchema),
  })

export const postCommercePriceBooks202609PriceBooksPriceBookIdValidateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      priceBookId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ).annotate({ jsonSchemaExamples: [null] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(PriceBookValidateResponseSchema),
})
