import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const PriceBookAddProductRequestSchema = z
  .object({
    productId: z
      .string()
      .meta({
        description:
          'The unique identifier of the product to be added to the price book. It is a string and is required.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type PriceBookAddProductRequest = z.infer<typeof PriceBookAddProductRequestSchema>

export const BatchInputPriceBookAddProductRequestSchema = z
  .object({
    inputs: z
      .array(PriceBookAddProductRequestSchema)
      .meta({
        description:
          'An array of PriceBookAddProductRequest objects, each representing a product to be added to the price book. This property is required.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type BatchInputPriceBookAddProductRequest = z.infer<
  typeof BatchInputPriceBookAddProductRequestSchema
>

export const PriceUpdateEntrySchema = z
  .object({
    currencyCode: z
      .string()
      .meta({
        description: 'The currency code for the price, represented as a string.',
        examples: [null],
      }),
    maxQuantity: z
      .int32()
      .meta({
        description: 'The maximum quantity applicable for this price, represented as a string.',
        examples: [null],
      })
      .exactOptional(),
    price: z
      .number()
      .meta({
        description:
          'An object representing the price details for the entry. The specific structure of this object is not detailed in the specification.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({ examples: [null] })

export type PriceUpdateEntry = z.infer<typeof PriceUpdateEntrySchema>

export const PricingUpdateRequestSchema = z
  .object({
    prices: z
      .array(PriceUpdateEntrySchema)
      .meta({
        description:
          'An array of PriceUpdateEntry objects, each representing the pricing details for a product, including the currency code and amount.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type PricingUpdateRequest = z.infer<typeof PricingUpdateRequestSchema>

export const PriceBookItemUpdateRequestSchema = z
  .object({
    archived: z
      .boolean()
      .meta({
        description: 'A boolean indicating whether the price book item is archived.',
        examples: [null],
      })
      .exactOptional(),
    billingFrequency: z
      .enum([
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
      ])
      .meta({
        description:
          'An object specifying the frequency at which billing occurs for the price book item.',
        examples: [null],
      })
      .exactOptional(),
    billingPeriod: z
      .string()
      .meta({
        description:
          'An object specifying the period over which billing occurs for the price book item.',
        examples: [null],
      })
      .exactOptional(),
    customProperties: z
      .record(z.string(), z.string().meta({ examples: [null] }))
      .meta({
        description:
          'A map of custom property names to their values, allowing for additional customization of the price book item.',
        examples: [null],
      }),
    pricing: PricingUpdateRequestSchema.exactOptional(),
    status: z
      .enum(['active', 'inactive'])
      .meta({
        description: 'An object indicating the current status of the price book item.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({ examples: [null] })

export type PriceBookItemUpdateRequest = z.infer<typeof PriceBookItemUpdateRequestSchema>

export const PriceBookItemBatchUpdateInputSchema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'The unique identifier for the price book item to be updated. It is a string.',
        examples: [null],
      }),
    properties: PriceBookItemUpdateRequestSchema,
  })
  .meta({ examples: [null] })

export type PriceBookItemBatchUpdateInput = z.infer<typeof PriceBookItemBatchUpdateInputSchema>

export const BatchInputPriceBookItemBatchUpdateInputSchema = z
  .object({
    inputs: z
      .array(PriceBookItemBatchUpdateInputSchema)
      .meta({
        description:
          'An array of objects, each representing a price book item to be updated. Each object must conform to the PriceBookItemBatchUpdateInput schema.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type BatchInputPriceBookItemBatchUpdateInput = z.infer<
  typeof BatchInputPriceBookItemBatchUpdateInputSchema
>

export const SimplePublicObjectIdSchema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'The unique identifier for this object, represented as a string.',
        examples: ['430001'],
      }),
  })
  .meta({ description: 'Contains the Id of a Public Object', examples: [null] })

export type SimplePublicObjectId = z.infer<typeof SimplePublicObjectIdSchema>

export const BatchInputSimplePublicObjectIdSchema = z
  .object({
    inputs: z
      .array(SimplePublicObjectIdSchema)
      .meta({
        description:
          'An array of SimplePublicObjectId objects, each representing a unique identifier for a public object. This property is required and is used to specify the objects involved in the batch operation.',
        examples: [null],
      }),
  })
  .meta({
    description:
      'Represents a batch input payload containing a list of simple public object IDs. This component is used when performing batch operations on multiple objects within HubSpot.',
    examples: [null],
  })

export type BatchInputSimplePublicObjectId = z.infer<typeof BatchInputSimplePublicObjectIdSchema>

export const PriceEntrySchema = z
  .object({
    currencyCode: z
      .string()
      .meta({
        description: 'A string representing the currency in which the price is denominated.',
        examples: [null],
      }),
    maxQuantity: z
      .int32()
      .meta({
        description:
          'A string specifying the maximum quantity for which this pricing entry is applicable.',
        examples: [null],
      })
      .exactOptional(),
    price: z
      .number()
      .meta({
        description: 'A number indicating the price of the product or service.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type PriceEntry = z.infer<typeof PriceEntrySchema>

export const PricingSchema = z
  .object({
    prices: z
      .array(PriceEntrySchema)
      .meta({
        description:
          'An array of price entries, each detailing the amount and currency for a specific pricing tier.',
        examples: [null],
      }),
    pricingModel: z
      .enum(['FLAT', 'GRADUATED', 'STAIRSTEP', 'VOLUME'])
      .meta({
        description:
          "The type of pricing model applied, which can be one of the following: 'FLAT', 'GRADUATED', 'STAIRSTEP', or 'VOLUME'.",
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type Pricing = z.infer<typeof PricingSchema>

export const PriceBookItemResponseSchema = z
  .object({
    archived: z
      .boolean()
      .meta({
        description: 'A boolean indicating whether the price book item is archived.',
        examples: [null],
      })
      .exactOptional(),
    archivedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when the price book item was archived, in ISO 8601 format.',
        examples: [null],
      })
      .exactOptional(),
    billingFrequency: z
      .enum([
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
      ])
      .meta({
        description:
          "The frequency at which billing occurs for the price book item. Valid values include 'annually', 'biweekly', 'monthly', 'one_time', 'per_five_years', 'per_four_years', 'per_six_months', 'per_three_years', 'per_two_years', 'quarterly', and 'weekly'.",
        examples: [null],
      })
      .exactOptional(),
    billingPeriod: z
      .string()
      .meta({ description: 'The billing period for the price book item.', examples: [null] })
      .exactOptional(),
    costOfGoodsSold: z
      .string()
      .meta({ description: 'The cost of goods sold for the price book item.', examples: [null] })
      .exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when the price book item was created, in ISO 8601 format.',
        examples: [null],
      })
      .exactOptional(),
    customProperties: z
      .record(z.string(), z.string().meta({ examples: [null] }))
      .meta({
        description: 'A map of custom property names to their values for the price book item.',
        examples: [null],
      }),
    description: z
      .string()
      .meta({ description: 'A description of the price book item.', examples: [null] })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'The unique identifier for the price book item.', examples: [null] }),
    images: z
      .string()
      .meta({
        description: 'A string representing images associated with the price book item.',
        examples: [null],
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The name of the price book item.', examples: [null] })
      .exactOptional(),
    priceBookId: z
      .string()
      .meta({
        description: 'The unique identifier for the price book containing this item.',
        examples: [null],
      })
      .exactOptional(),
    pricing: PricingSchema.exactOptional(),
    productClassification: z
      .enum(['BUNDLE', 'STANDALONE', 'VARIANT'])
      .meta({
        description:
          "The classification of the product. Valid values include 'BUNDLE', 'STANDALONE', and 'VARIANT'.",
        examples: [null],
      })
      .exactOptional(),
    productId: z
      .string()
      .meta({
        description: 'The unique identifier for the product associated with the price book item.',
        examples: [null],
      }),
    productType: z
      .enum(['INVENTORY', 'NON_INVENTORY', 'SERVICE'])
      .meta({
        description:
          "The type of product. Valid values include 'INVENTORY', 'NON_INVENTORY', and 'SERVICE'.",
        examples: [null],
      })
      .exactOptional(),
    recurringBillingTerms: z
      .enum(['AUTOMATICALLY_RENEW', 'FIXED'])
      .meta({
        description:
          "The terms of recurring billing for the price book item. Valid values include 'AUTOMATICALLY_RENEW' and 'FIXED'.",
        examples: [null],
      })
      .exactOptional(),
    sku: z
      .string()
      .meta({
        description: 'The stock keeping unit (SKU) of the price book item.',
        examples: [null],
      })
      .exactOptional(),
    status: z
      .enum(['active', 'inactive'])
      .meta({
        description:
          "The current status of the price book item. Valid values include 'active' and 'inactive'.",
        examples: [null],
      })
      .exactOptional(),
    taxCategory: z
      .string()
      .meta({ description: 'The tax category of the price book item.', examples: [null] })
      .exactOptional(),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date and time when the price book item was last updated, in ISO 8601 format.',
        examples: [null],
      })
      .exactOptional(),
    url: z
      .string()
      .meta({ description: 'A URL associated with the price book item.', examples: [null] })
      .exactOptional(),
  })
  .meta({ examples: [null] })

export type PriceBookItemResponse = z.infer<typeof PriceBookItemResponseSchema>

export const BatchResponsePriceBookItemResponseSchema = z
  .object({
    completedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date and time when the batch operation was completed, in ISO 8601 format.',
        examples: [null],
      }),
    links: z
      .record(z.string(), z.string().meta({ examples: [null] }))
      .meta({
        description:
          'A map of link names to associated URIs providing additional information or actions related to the batch operation.',
        examples: [null],
      })
      .exactOptional(),
    requestedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date and time when the batch operation was requested, in ISO 8601 format.',
        examples: [null],
      })
      .exactOptional(),
    results: z
      .array(PriceBookItemResponseSchema)
      .meta({
        description:
          'An array of PriceBookItemResponse objects representing the individual results of the batch operation.',
        examples: [null],
      }),
    startedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when the batch operation started, in ISO 8601 format.',
        examples: [null],
      }),
    status: z
      .enum(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING'])
      .meta({
        description:
          "The current status of the batch operation. Valid values include 'PENDING', 'PROCESSING', 'CANCELED', and 'COMPLETE'.",
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type BatchResponsePriceBookItemResponse = z.infer<
  typeof BatchResponsePriceBookItemResponseSchema
>

export const ErrorDetailSchema = z
  .object({
    code: z
      .string()
      .meta({ description: 'The status code associated with the error detail.', examples: [null] })
      .exactOptional(),
    context: z
      .record(z.string(), z.array(z.string().meta({ examples: [null] })).meta({ examples: [null] }))
      .meta({
        description:
          'Context about the error condition, which may include additional information such as missing scopes or invalid property names.',
        examples: ['{missingScopes=[scope1, scope2]}'],
      })
      .exactOptional(),
    in: z
      .string()
      .meta({
        description: 'The name of the field or parameter in which the error was found.',
        examples: [null],
      })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description:
          'A human readable message describing the error along with remediation steps where appropriate. This is a required property.',
        examples: [null],
      }),
    subCategory: z
      .string()
      .meta({
        description: 'A specific category that contains more specific detail about the error.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents detailed information about an error that occurred in the API. This component is used to provide additional context and specifics about errors, typically as part of an error response.',
    examples: [null],
  })

export type ErrorDetail = z.infer<typeof ErrorDetailSchema>

export const StandardErrorSchema = z
  .object({
    category: z
      .string()
      .meta({ description: 'A string specifying the category of the error.', examples: [null] }),
    context: z
      .record(z.string(), z.array(z.string().meta({ examples: [null] })).meta({ examples: [null] }))
      .meta({
        description:
          'An object containing additional context about the error, with each key mapping to an array of strings.',
        examples: [null],
      }),
    errors: z
      .array(ErrorDetailSchema)
      .meta({
        description:
          'An array of ErrorDetail objects providing further information about the error.',
        examples: [null],
      }),
    id: z
      .string()
      .meta({
        description: 'A string representing the unique identifier of the error.',
        examples: [null],
      })
      .exactOptional(),
    links: z
      .record(z.string(), z.string().meta({ examples: [null] }))
      .meta({
        description:
          'An object mapping link names to URIs that provide documentation or remediation steps related to the error.',
        examples: [null],
      }),
    message: z
      .string()
      .meta({
        description: 'A string containing a human-readable message that describes the error.',
        examples: [null],
      }),
    status: z
      .string()
      .meta({ description: 'A string indicating the status of the error.', examples: [null] }),
    subCategory: z
      .object({})
      .meta({
        description: 'An object providing more specific details about the error category.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({ description: 'Ye olde error', examples: [null] })

export type StandardError = z.infer<typeof StandardErrorSchema>

export const BatchResponsePriceBookItemResponseWithErrorsSchema = z
  .object({
    completedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date and time when the batch operation was completed, in ISO 8601 format.',
        examples: [null],
      }),
    errors: z
      .array(StandardErrorSchema)
      .meta({
        description:
          'An array of errors encountered during the batch operation, each represented as a StandardError object.',
        examples: [null],
      })
      .exactOptional(),
    links: z
      .record(z.string(), z.string().meta({ examples: [null] }))
      .meta({
        description:
          'A map of link names to associated URIs, providing additional context or actions related to the batch operation.',
        examples: [null],
      })
      .exactOptional(),
    numErrors: z
      .int32()
      .meta({
        description: 'The number of errors encountered during the batch operation.',
        examples: [null],
      })
      .exactOptional(),
    requestedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date and time when the batch operation was requested, in ISO 8601 format.',
        examples: [null],
      })
      .exactOptional(),
    results: z
      .array(PriceBookItemResponseSchema)
      .meta({
        description:
          'An array of results from the batch operation, each represented as a PriceBookItemResponse object.',
        examples: [null],
      }),
    startedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when the batch operation started, in ISO 8601 format.',
        examples: [null],
      }),
    status: z
      .enum(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING'])
      .meta({
        description:
          "The current status of the batch operation. Valid values include 'PENDING', 'PROCESSING', 'CANCELED', and 'COMPLETE'.",
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type BatchResponsePriceBookItemResponseWithErrors = z.infer<
  typeof BatchResponsePriceBookItemResponseWithErrorsSchema
>

export const BatchResponseSimplePublicObjectIdWithErrorsSchema = z
  .object({
    completedAt: z.iso.datetime({ offset: true }).meta({ examples: [null] }),
    errors: z
      .array(StandardErrorSchema)
      .meta({ examples: [null] })
      .exactOptional(),
    links: z
      .record(z.string(), z.string().meta({ examples: [null] }))
      .meta({ examples: [null] })
      .exactOptional(),
    numErrors: z
      .int32()
      .meta({ examples: [null] })
      .exactOptional(),
    requestedAt: z.iso
      .datetime({ offset: true })
      .meta({ examples: [null] })
      .exactOptional(),
    results: z.array(SimplePublicObjectIdSchema).meta({ examples: [null] }),
    startedAt: z.iso.datetime({ offset: true }).meta({ examples: [null] }),
    status: z.enum(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING']).meta({ examples: [null] }),
  })
  .meta({ examples: [null] })

export type BatchResponseSimplePublicObjectIdWithErrors = z.infer<
  typeof BatchResponseSimplePublicObjectIdWithErrorsSchema
>

export const NextPageSchema = z
  .object({
    after: z
      .string()
      .meta({
        description:
          'A string token used as a cursor for pagination to retrieve the next set of results.',
        examples: [null],
      }),
    link: z
      .string()
      .meta({
        description: 'A string URL that provides a direct link to the next page of results.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies the paging information needed to retrieve the next set of results in a paginated API response',
    examples: [null],
  })

export type NextPage = z.infer<typeof NextPageSchema>

export const ForwardPagingSchema = z
  .object({ next: NextPageSchema.exactOptional() })
  .meta({
    description:
      'Paging information for forward-only pagination. Contains the next page reference when more results are available; omitted or empty on the last page.',
    examples: [null],
  })

export type ForwardPaging = z.infer<typeof ForwardPagingSchema>

export const CollectionResponsePriceBookItemResponseForwardPagingSchema = z
  .object({
    paging: ForwardPagingSchema.exactOptional(),
    results: z
      .array(PriceBookItemResponseSchema)
      .meta({
        description:
          'An array of price book items, each represented by a PriceBookItemResponse object.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type CollectionResponsePriceBookItemResponseForwardPaging = z.infer<
  typeof CollectionResponsePriceBookItemResponseForwardPagingSchema
>

export const PriceBookResponseSchema = z
  .object({
    archived: z
      .boolean()
      .meta({
        description: 'A boolean indicating whether this price book is archived.',
        examples: [null],
      })
      .exactOptional(),
    archivedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when this price book was archived.',
        examples: [null],
      })
      .exactOptional(),
    autoAssignmentEnabled: z
      .boolean()
      .meta({
        description:
          'Indicates whether auto-assignment is enabled for the price book. A boolean value.',
        examples: [null],
      }),
    countOfIncludedProducts: z
      .int32()
      .meta({
        description: 'The number of products included in this price book.',
        examples: [null],
      }),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when this price book was created.',
        examples: [null],
      })
      .exactOptional(),
    customProperties: z
      .record(z.string(), z.string().meta({ examples: [null] }))
      .meta({
        description: 'A map of custom property names to their values for this price book.',
        examples: [null],
      }),
    description: z
      .string()
      .meta({ description: 'A description of the price book.', examples: [null] })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'The unique identifier for this price book.', examples: [null] }),
    name: z
      .string()
      .meta({ description: 'The name of the price book.', examples: [null] })
      .exactOptional(),
    status: z
      .enum(['ACTIVE', 'INACTIVE'])
      .meta({
        description:
          "The current status of the price book. Valid values include 'ACTIVE' and 'INACTIVE'.",
        examples: [null],
      }),
    supportedCurrencies: z
      .array(z.string().meta({ examples: [null] }))
      .meta({
        description: 'An array of currency codes that this price book supports.',
        examples: [null],
      }),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when this price book was last updated.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({ examples: [null] })

export type PriceBookResponse = z.infer<typeof PriceBookResponseSchema>

export const CollectionResponsePriceBookResponseForwardPagingSchema = z
  .object({
    paging: ForwardPagingSchema.exactOptional(),
    results: z
      .array(PriceBookResponseSchema)
      .meta({
        description:
          'An array of price book objects, each represented by the PriceBookResponse schema.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type CollectionResponsePriceBookResponseForwardPaging = z.infer<
  typeof CollectionResponsePriceBookResponseForwardPagingSchema
>

export const ErrorSchema = z
  .object({
    category: z
      .string()
      .meta({ description: 'The error category, represented as a string.', examples: [null] }),
    context: z
      .record(z.string(), z.array(z.string().meta({ examples: [null] })).meta({ examples: [null] }))
      .meta({
        description:
          'An object providing context about the error condition. It contains additional properties, each being an array of strings.',
        examples: ['{invalidPropertyName=[propertyValue], missingScopes=[scope1, scope2]}'],
      })
      .exactOptional(),
    correlationId: z
      .uuid()
      .meta({
        description:
          'A unique identifier for the request, represented as a UUID string. Include this value with any error reports or support tickets.',
        examples: ['aeb5f871-7f07-4993-9211-075dc63e7cbf'],
      }),
    errors: z
      .array(ErrorDetailSchema)
      .meta({
        description:
          'An array providing further information about the error, with each item being an ErrorDetail object.',
        examples: [null],
      })
      .exactOptional(),
    links: z
      .record(z.string(), z.string().meta({ examples: [null] }))
      .meta({
        description:
          'An object that maps link names to associated URIs containing documentation about the error or recommended remediation steps. Each property is a string.',
        examples: [null],
      })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description:
          'A human readable message describing the error along with remediation steps where appropriate. It is a string.',
        examples: ['An error occurred'],
      }),
    subCategory: z
      .string()
      .meta({
        description:
          'A specific category that contains more specific detail about the error, represented as a string.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({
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
  })

export type Error = z.infer<typeof ErrorSchema>

export const PriceBookCreateRequestSchema = z
  .object({
    customProperties: z
      .record(z.string(), z.string().meta({ examples: [null] }))
      .meta({
        description:
          'An object containing custom properties for the price book. Each property is a key-value pair where the key is a string and the value is also a string. This is a required property.',
        examples: [null],
      }),
    description: z
      .string()
      .meta({
        description: 'A description of the price book. This is an optional string property.',
        examples: [null],
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description: 'The name of the price book. It is a required string property.',
        examples: [null],
      }),
    supportedCurrencies: z
      .array(z.string().meta({ examples: [null] }))
      .meta({
        description:
          'An array of strings representing the currencies supported by the price book. This is a required property.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type PriceBookCreateRequest = z.infer<typeof PriceBookCreateRequestSchema>

export const PriceBookUpdateRequestSchema = z
  .object({
    customProperties: z
      .record(z.string(), z.string().meta({ examples: [null] }))
      .meta({
        description:
          'An object containing custom properties for the price book, where each key is a property name and the value is a string.',
        examples: [null],
      }),
    description: z
      .string()
      .meta({
        description: 'An object representing the description of the price book to be updated.',
        examples: [null],
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description: 'An object representing the name of the price book to be updated.',
        examples: [null],
      })
      .exactOptional(),
    supportedCurrencies: z
      .array(z.string().meta({ examples: [null] }))
      .meta({
        description: 'An array of strings representing the currencies supported by the price book.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({ examples: [null] })

export type PriceBookUpdateRequest = z.infer<typeof PriceBookUpdateRequestSchema>

export const PriceBookValidateResponseSchema = z
  .object({
    errors: z
      .array(ErrorDetailSchema)
      .meta({
        description:
          'An array of ErrorDetail objects providing information about any errors encountered during validation.',
        examples: [null],
      }),
    isValid: z
      .boolean()
      .meta({
        description: 'A boolean indicating whether the price book is valid.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type PriceBookValidateResponse = z.infer<typeof PriceBookValidateResponseSchema>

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
  query: z.object({
    after: z
      .string()
      .meta({ examples: [null] })
      .exactOptional(),
    archived: z
      .stringbool()
      .meta({ examples: [null] })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [null] })
      .exactOptional(),
  }),
  response: CollectionResponsePriceBookResponseForwardPagingSchema,
})

export const postCommercePriceBooks202609PriceBooksHandler = defineHandler({
  json: PriceBookCreateRequestSchema,
  response: PriceBookResponseSchema,
})

export const getCommercePriceBooks202609PriceBooksPriceBookIdHandler = defineHandler({
  param: z.object({
    priceBookId: z.coerce
      .bigint()
      .pipe(z.int64())
      .meta({ examples: [null] }),
  }),
  query: z.object({
    archived: z
      .stringbool()
      .meta({ examples: [null] })
      .exactOptional(),
  }),
  response: PriceBookResponseSchema,
})

export const deleteCommercePriceBooks202609PriceBooksPriceBookIdHandler = defineHandler({
  param: z.object({
    priceBookId: z.coerce
      .bigint()
      .pipe(z.int64())
      .meta({ examples: [null] }),
  }),
})

export const patchCommercePriceBooks202609PriceBooksPriceBookIdHandler = defineHandler({
  param: z.object({
    priceBookId: z.coerce
      .bigint()
      .pipe(z.int64())
      .meta({ examples: [null] }),
  }),
  json: PriceBookUpdateRequestSchema,
  response: PriceBookResponseSchema,
})

export const postCommercePriceBooks202609PriceBooksPriceBookIdActivateHandler = defineHandler({
  param: z.object({
    priceBookId: z.coerce
      .bigint()
      .pipe(z.int64())
      .meta({ examples: [null] }),
  }),
  response: PriceBookResponseSchema,
})

export const postCommercePriceBooks202609PriceBooksPriceBookIdDeactivateHandler = defineHandler({
  param: z.object({
    priceBookId: z.coerce
      .bigint()
      .pipe(z.int64())
      .meta({ examples: [null] }),
  }),
  response: PriceBookResponseSchema,
})

export const getCommercePriceBooks202609PriceBooksPriceBookIdItemsHandler = defineHandler({
  param: z.object({
    priceBookId: z.coerce
      .bigint()
      .pipe(z.int64())
      .meta({ examples: [null] }),
  }),
  query: z.object({
    after: z
      .string()
      .meta({ examples: [null] })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [null] })
      .exactOptional(),
    properties: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string().meta({ examples: [null] })),
      )
      .meta({ examples: [null] })
      .exactOptional(),
  }),
  response: CollectionResponsePriceBookItemResponseForwardPagingSchema,
})

export const postCommercePriceBooks202609PriceBooksPriceBookIdItemsHandler = defineHandler({
  param: z.object({
    priceBookId: z.coerce
      .bigint()
      .pipe(z.int64())
      .meta({ examples: [null] }),
  }),
  json: PriceBookAddProductRequestSchema,
  response: PriceBookItemResponseSchema,
})

export const postCommercePriceBooks202609PriceBooksPriceBookIdItemsBatchArchiveHandler =
  defineHandler({
    param: z.object({
      priceBookId: z.coerce
        .bigint()
        .pipe(z.int64())
        .meta({ examples: [null] }),
    }),
    json: BatchInputSimplePublicObjectIdSchema,
    response: BatchResponseSimplePublicObjectIdWithErrorsSchema,
  })

export const postCommercePriceBooks202609PriceBooksPriceBookIdItemsBatchCreateHandler =
  defineHandler({
    param: z.object({
      priceBookId: z.coerce
        .bigint()
        .pipe(z.int64())
        .meta({ examples: [null] }),
    }),
    json: BatchInputPriceBookAddProductRequestSchema,
    response: z.union([
      BatchResponsePriceBookItemResponseSchema,
      BatchResponsePriceBookItemResponseWithErrorsSchema,
    ]),
  })

export const postCommercePriceBooks202609PriceBooksPriceBookIdItemsBatchUpdateHandler =
  defineHandler({
    param: z.object({
      priceBookId: z.coerce
        .bigint()
        .pipe(z.int64())
        .meta({ examples: [null] }),
    }),
    json: BatchInputPriceBookItemBatchUpdateInputSchema,
    response: z.union([
      BatchResponsePriceBookItemResponseSchema,
      BatchResponsePriceBookItemResponseWithErrorsSchema,
    ]),
  })

export const getCommercePriceBooks202609PriceBooksPriceBookIdItemsPriceBookItemIdHandler =
  defineHandler({
    param: z.object({
      priceBookId: z.coerce
        .bigint()
        .pipe(z.int64())
        .meta({ examples: [null] }),
      priceBookItemId: z.coerce
        .bigint()
        .pipe(z.int64())
        .meta({ examples: [null] }),
    }),
    query: z.object({
      archived: z
        .stringbool()
        .meta({ examples: [null] })
        .exactOptional(),
      properties: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string().meta({ examples: [null] })),
        )
        .meta({ examples: [null] })
        .exactOptional(),
    }),
    response: PriceBookItemResponseSchema,
  })

export const deleteCommercePriceBooks202609PriceBooksPriceBookIdItemsPriceBookItemIdHandler =
  defineHandler({
    param: z.object({
      priceBookId: z.coerce
        .bigint()
        .pipe(z.int64())
        .meta({ examples: [null] }),
      priceBookItemId: z.coerce
        .bigint()
        .pipe(z.int64())
        .meta({ examples: [null] }),
    }),
  })

export const patchCommercePriceBooks202609PriceBooksPriceBookIdItemsPriceBookItemIdHandler =
  defineHandler({
    param: z.object({
      priceBookId: z.coerce
        .bigint()
        .pipe(z.int64())
        .meta({ examples: [null] }),
      priceBookItemId: z.coerce
        .bigint()
        .pipe(z.int64())
        .meta({ examples: [null] }),
    }),
    query: z.object({
      archived: z
        .stringbool()
        .meta({ examples: [null] })
        .exactOptional(),
    }),
    json: PriceBookItemUpdateRequestSchema,
    response: PriceBookItemResponseSchema,
  })

export const postCommercePriceBooks202609PriceBooksPriceBookIdValidateHandler = defineHandler({
  param: z.object({
    priceBookId: z.coerce
      .bigint()
      .pipe(z.int64())
      .meta({ examples: [null] }),
  }),
  response: PriceBookValidateResponseSchema,
})
