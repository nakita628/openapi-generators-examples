import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const PublicCampaignBatchUpdateItemSchema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'The unique identifier for the campaign to be updated. It is a string.',
        examples: [null],
      }),
    properties: z
      .record(z.string(), z.string().meta({ examples: [null] }))
      .meta({
        description:
          'An object containing key-value pairs of the campaign properties to be updated. Each key is a property name, and each value is the new value for that property, represented as a string.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type PublicCampaignBatchUpdateItem = z.infer<typeof PublicCampaignBatchUpdateItemSchema>

export const BatchInputPublicCampaignBatchUpdateItemSchema = z
  .object({
    inputs: z
      .array(PublicCampaignBatchUpdateItemSchema)
      .meta({
        description:
          'An array of PublicCampaignBatchUpdateItem objects, each containing the details required to update a specific campaign.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type BatchInputPublicCampaignBatchUpdateItem = z.infer<
  typeof BatchInputPublicCampaignBatchUpdateItemSchema
>

export const PublicCampaignDeleteInputSchema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'The unique identifier of the campaign to be deleted. It is a string.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type PublicCampaignDeleteInput = z.infer<typeof PublicCampaignDeleteInputSchema>

export const BatchInputPublicCampaignDeleteInputSchema = z
  .object({
    inputs: z
      .array(PublicCampaignDeleteInputSchema)
      .meta({
        description:
          "An array of PublicCampaignDeleteInput objects, each representing a campaign to be deleted. Each object must include the campaign's unique identifier.",
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type BatchInputPublicCampaignDeleteInput = z.infer<
  typeof BatchInputPublicCampaignDeleteInputSchema
>

export const PublicCampaignInputSchema = z
  .object({
    properties: z
      .record(z.string(), z.string().meta({ examples: [null] }))
      .meta({
        description:
          "An object containing key-value pairs where each key is a property name and each value is a string representing the property's value. This object holds the various attributes of the campaign.",
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type PublicCampaignInput = z.infer<typeof PublicCampaignInputSchema>

export const BatchInputPublicCampaignInputSchema = z
  .object({
    inputs: z
      .array(PublicCampaignInputSchema)
      .meta({
        description:
          'An array of PublicCampaignInput objects, each representing the properties of a campaign to be created. This is a required field.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type BatchInputPublicCampaignInput = z.infer<typeof BatchInputPublicCampaignInputSchema>

export const PublicCampaignReadInputSchema = z
  .object({
    id: z
      .string()
      .meta({
        description:
          'The unique identifier for the campaign. It is a string and is required to retrieve the campaign details.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type PublicCampaignReadInput = z.infer<typeof PublicCampaignReadInputSchema>

export const BatchInputPublicCampaignReadInputSchema = z
  .object({
    inputs: z
      .array(PublicCampaignReadInputSchema)
      .meta({
        description:
          'An array of PublicCampaignReadInput objects, each containing the ID of a campaign to be read. This property is required.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type BatchInputPublicCampaignReadInput = z.infer<
  typeof BatchInputPublicCampaignReadInputSchema
>

export const PublicBusinessUnitSchema = z
  .object({
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The unique identifier for the business unit, represented as a 64-bit integer.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type PublicBusinessUnit = z.infer<typeof PublicBusinessUnitSchema>

export const PublicCampaignSchema = z
  .object({
    businessUnits: z
      .array(PublicBusinessUnitSchema)
      .meta({
        description:
          'An array of business units associated with the campaign, where each business unit is represented by its unique identifier.',
        examples: [null],
      }),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when the campaign was created, in ISO 8601 format.',
        examples: [null],
      }),
    id: z
      .string()
      .meta({ description: 'The unique identifier for the campaign.', examples: [null] }),
    properties: z
      .record(z.string(), z.string().meta({ examples: [null] }))
      .meta({
        description:
          'A map of custom property names to their values, representing specific attributes of the campaign.',
        examples: [null],
      }),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when the campaign was last updated, in ISO 8601 format.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type PublicCampaign = z.infer<typeof PublicCampaignSchema>

export const BatchResponsePublicCampaignSchema = z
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
          'A map of link names to associated URIs that provide additional information related to the batch operation.',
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
      .array(PublicCampaignSchema)
      .meta({
        description:
          'An array of public campaign objects that represent the results of the batch operation.',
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

export type BatchResponsePublicCampaign = z.infer<typeof BatchResponsePublicCampaignSchema>

export const NextPageSchema = z
  .object({
    after: z
      .string()
      .meta({
        description:
          'A string token that serves as the paging cursor, indicating the position after the last successfully read resource.',
        examples: [null],
      }),
    link: z
      .string()
      .meta({
        description: 'A string URL that provides a link to the next page of results.',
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

export const PreviousPageSchema = z
  .object({
    before: z
      .string()
      .meta({
        description:
          'A string token used to identify the position before the current page in the paginated results.',
        examples: [null],
      }),
    link: z
      .string()
      .meta({
        description: 'A URL string that provides a link to the previous page of results.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'specifies the paging information needed to retrieve the previous set of results in a paginated API response',
    examples: [null],
  })

export type PreviousPage = z.infer<typeof PreviousPageSchema>

export const PagingSchema = z
  .object({ next: NextPageSchema.exactOptional(), prev: PreviousPageSchema.exactOptional() })
  .meta({
    description:
      'Represents the pagination information for navigating through a list of results in the API. It provides details on how to access the previous or next set of results.',
    examples: [null],
  })

export type Paging = z.infer<typeof PagingSchema>

export const PublicCampaignAssetSchema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'The unique identifier for the campaign asset, represented as a string.',
        examples: [null],
      }),
    metrics: z
      .record(z.string(), z.number().meta({ examples: [null] }))
      .meta({
        description:
          'A collection of performance metrics for the campaign asset, represented as a map where each key is a metric name and each value is a number.',
        examples: [null],
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description: 'The name of the campaign asset, represented as a string.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({ examples: [null] })

export type PublicCampaignAsset = z.infer<typeof PublicCampaignAssetSchema>

export const CollectionResponsePublicCampaignAssetSchema = z
  .object({
    paging: PagingSchema.exactOptional(),
    results: z
      .array(PublicCampaignAssetSchema)
      .meta({
        description:
          'An array of PublicCampaignAsset objects, each representing an individual campaign asset.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type CollectionResponsePublicCampaignAsset = z.infer<
  typeof CollectionResponsePublicCampaignAssetSchema
>

export const PublicCampaignWithAssetsSchema = z
  .object({
    assets: z
      .record(z.string(), CollectionResponsePublicCampaignAssetSchema)
      .meta({
        description:
          'A map of asset types to their respective collections of campaign assets, represented by CollectionResponsePublicCampaignAsset objects.',
        examples: [null],
      }),
    businessUnits: z
      .array(PublicBusinessUnitSchema)
      .meta({
        description:
          'An array of business units associated with the campaign, each represented by a PublicBusinessUnit object.',
        examples: [null],
      }),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when the campaign was created, in ISO 8601 format.',
        examples: [null],
      }),
    id: z
      .string()
      .meta({
        description: 'The unique identifier for the campaign, represented as a string.',
        examples: [null],
      }),
    properties: z
      .record(z.string(), z.string().meta({ examples: [null] }))
      .meta({
        description:
          'A map of custom property names to their values, where each value is a string.',
        examples: [null],
      }),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when the campaign was last updated, in ISO 8601 format.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type PublicCampaignWithAssets = z.infer<typeof PublicCampaignWithAssetsSchema>

export const BatchResponsePublicCampaignWithAssetsSchema = z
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
          'A map of link names to associated URIs, providing additional resources or documentation related to the batch operation.',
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
      .array(PublicCampaignWithAssetsSchema)
      .meta({
        description:
          'An array of PublicCampaignWithAssets objects, representing the campaigns involved in the batch operation.',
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

export type BatchResponsePublicCampaignWithAssets = z.infer<
  typeof BatchResponsePublicCampaignWithAssetsSchema
>

export const ErrorDetailSchema = z
  .object({
    code: z
      .string()
      .meta({
        description: 'The status code associated with the error detail. This is a string.',
        examples: [null],
      })
      .exactOptional(),
    context: z
      .record(z.string(), z.array(z.string().meta({ examples: [null] })).meta({ examples: [null] }))
      .meta({
        description:
          'Context about the error condition, provided as an object where each key is a context name and the value is an array of strings providing additional information.',
        examples: ['{missingScopes=[scope1, scope2]}'],
      })
      .exactOptional(),
    in: z
      .string()
      .meta({
        description:
          'The name of the field or parameter in which the error was found. This is a string.',
        examples: [null],
      })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description:
          'A human readable message describing the error along with remediation steps where appropriate. This is a string.',
        examples: [null],
      }),
    subCategory: z
      .string()
      .meta({
        description:
          'A specific category that contains more specific detail about the error. This is a string.',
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
      .meta({ description: 'A string categorizing the type of error.', examples: [null] }),
    context: z
      .record(z.string(), z.array(z.string().meta({ examples: [null] })).meta({ examples: [null] }))
      .meta({
        description:
          'An object containing additional context about the error, with keys as context names and values as arrays of strings.',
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
        description: 'A string representing a unique identifier for the error.',
        examples: [null],
      })
      .exactOptional(),
    links: z
      .record(z.string(), z.string().meta({ examples: [null] }))
      .meta({
        description:
          'An object mapping link names to associated URIs that contain documentation or remediation steps related to the error.',
        examples: [null],
      }),
    message: z
      .string()
      .meta({
        description: 'A string containing a human-readable message describing the error.',
        examples: [null],
      }),
    status: z
      .string()
      .meta({ description: 'A string indicating the status of the error.', examples: [null] }),
    subCategory: z
      .object({})
      .meta({
        description: 'An object providing more specific categorization of the error.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({ description: 'Ye olde error', examples: [null] })

export type StandardError = z.infer<typeof StandardErrorSchema>

export const BatchResponsePublicCampaignWithAssetsWithErrorsSchema = z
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
          'An array of errors that occurred during the batch operation, each described by a standard error object.',
        examples: [null],
      })
      .exactOptional(),
    links: z
      .record(z.string(), z.string().meta({ examples: [null] }))
      .meta({
        description:
          'A map of link names to associated URIs that provide additional information about the batch operation.',
        examples: [null],
      })
      .exactOptional(),
    numErrors: z
      .int32()
      .meta({
        description: 'The number of errors that occurred during the batch operation.',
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
      .array(PublicCampaignWithAssetsSchema)
      .meta({
        description:
          'An array of campaigns with their associated assets that were processed in the batch operation.',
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

export type BatchResponsePublicCampaignWithAssetsWithErrors = z.infer<
  typeof BatchResponsePublicCampaignWithAssetsWithErrorsSchema
>

export const BatchResponsePublicCampaignWithErrorsSchema = z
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
          'An array of standard error objects detailing any errors that occurred during the batch operation.',
        examples: [null],
      })
      .exactOptional(),
    links: z
      .record(z.string(), z.string().meta({ examples: [null] }))
      .meta({
        description:
          'A map of link names to associated URIs, providing additional information or actions related to the batch operation.',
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
      .array(PublicCampaignSchema)
      .meta({
        description:
          'An array of public campaign objects representing the results of the batch operation.',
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

export type BatchResponsePublicCampaignWithErrors = z.infer<
  typeof BatchResponsePublicCampaignWithErrorsSchema
>

export const ForwardPagingSchema = z
  .object({ next: NextPageSchema.exactOptional() })
  .meta({
    description:
      'Paging information for forward-only pagination. Contains the next page reference when more results are available; omitted or empty on the last page.',
    examples: [null],
  })

export type ForwardPaging = z.infer<typeof ForwardPagingSchema>

export const ContactReferenceSchema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'The unique identifier for the contact reference, represented as a string.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type ContactReference = z.infer<typeof ContactReferenceSchema>

export const CollectionResponseContactReferenceForwardPagingSchema = z
  .object({
    paging: ForwardPagingSchema.exactOptional(),
    results: z
      .array(ContactReferenceSchema)
      .meta({
        description:
          'An array of contact references, each representing a contact associated with the campaign. Each item in the array is a ContactReference object.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type CollectionResponseContactReferenceForwardPaging = z.infer<
  typeof CollectionResponseContactReferenceForwardPagingSchema
>

export const CollectionResponsePublicCampaignAssetForwardPagingSchema = z
  .object({
    paging: ForwardPagingSchema.exactOptional(),
    results: z
      .array(PublicCampaignAssetSchema)
      .meta({
        description: 'An array of PublicCampaignAsset objects, each representing a campaign asset.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type CollectionResponsePublicCampaignAssetForwardPaging = z.infer<
  typeof CollectionResponsePublicCampaignAssetForwardPagingSchema
>

export const CollectionResponseStringNoPagingSchema = z
  .object({
    results: z
      .array(z.string().meta({ examples: [null] }))
      .meta({
        description:
          'An array of strings representing the collection of results returned by the API. Each item in the array is a string.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type CollectionResponseStringNoPaging = z.infer<
  typeof CollectionResponseStringNoPagingSchema
>

export const CollectionResponseWithTotalPublicCampaignSchema = z
  .object({
    paging: PagingSchema.exactOptional(),
    results: z
      .array(PublicCampaignSchema)
      .meta({
        description:
          'An array of PublicCampaign objects, each representing a campaign with its associated details.',
        examples: [null],
      }),
    total: z
      .int32()
      .meta({
        description: 'An integer representing the total number of campaigns available.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type CollectionResponseWithTotalPublicCampaign = z.infer<
  typeof CollectionResponseWithTotalPublicCampaignSchema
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
          'An object providing context about the error condition, where each key is a string and each value is an array of strings.',
        examples: ['{invalidPropertyName=[propertyValue], missingScopes=[scope1, scope2]}'],
      })
      .exactOptional(),
    correlationId: z
      .uuid()
      .meta({
        description:
          'A unique identifier for the request, formatted as a UUID. This should be included with any error reports or support tickets.',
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
          'A map of link names to associated URIs containing documentation about the error or recommended remediation steps, represented as an object with string values.',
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

export const MetricsCountersSchema = z
  .object({
    influencedContacts: z
      .int32()
      .meta({
        description:
          'The number of contacts that were influenced by the campaign. This is an integer value.',
        examples: [null],
      }),
    newContactsFirstTouch: z
      .int32()
      .meta({
        description:
          'The number of new contacts that had their first interaction with the campaign. This is an integer value.',
        examples: [null],
      }),
    newContactsLastTouch: z
      .int32()
      .meta({
        description:
          'The number of new contacts that had their last interaction with the campaign. This is an integer value.',
        examples: [null],
      }),
    sessions: z
      .int32()
      .meta({
        description:
          'The number of sessions associated with the campaign. This is an integer value.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type MetricsCounters = z.infer<typeof MetricsCountersSchema>

export const PublicBudgetItemSchema = z
  .object({
    amount: z
      .number()
      .meta({
        description: 'The financial amount allocated to this budget item, represented as a number.',
        examples: [null],
      }),
    createdAt: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'A Unix timestamp in milliseconds indicating when this budget item was created.',
        examples: [null],
      }),
    description: z
      .string()
      .meta({
        description: 'A description of the budget item, represented as a string.',
        examples: [null],
      })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description: 'The unique identifier for this budget item, represented as a string.',
        examples: [null],
      }),
    name: z
      .string()
      .meta({
        description: 'The name of the budget item, represented as a string.',
        examples: [null],
      }),
    order: z
      .int32()
      .meta({
        description:
          'An integer representing the order or sequence of this budget item within the campaign.',
        examples: [null],
      }),
    updatedAt: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'A Unix timestamp in milliseconds indicating when this budget item was last updated.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type PublicBudgetItem = z.infer<typeof PublicBudgetItemSchema>

export const PublicBudgetItemInputSchema = z
  .object({
    amount: z
      .number()
      .meta({
        description: 'The monetary value of the budget item, represented as a number.',
        examples: [null],
      }),
    description: z
      .string()
      .meta({
        description: 'A string providing additional details about the budget item.',
        examples: [null],
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description: 'The name of the budget item. It is a string that identifies the budget item.',
        examples: [null],
      }),
    order: z
      .int32()
      .meta({
        description: 'An integer indicating the order or sequence of the budget item.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type PublicBudgetItemInput = z.infer<typeof PublicBudgetItemInputSchema>

export const PublicSpendItemSchema = z
  .object({
    amount: z
      .number()
      .meta({
        description:
          'The financial amount associated with the spend item, represented as a number.',
        examples: [null],
      }),
    createdAt: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'A Unix timestamp in milliseconds indicating when the spend item was created.',
        examples: [null],
      }),
    description: z
      .string()
      .meta({
        description: 'A string providing additional details about the spend item.',
        examples: [null],
      })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description: 'The unique identifier for the spend item, represented as a string.',
        examples: [null],
      }),
    name: z
      .string()
      .meta({
        description: 'The name of the spend item, represented as a string.',
        examples: [null],
      }),
    order: z
      .int32()
      .meta({
        description: 'An integer indicating the order or sequence of the spend item.',
        examples: [null],
      }),
    updatedAt: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'A Unix timestamp in milliseconds indicating when the spend item was last updated.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type PublicSpendItem = z.infer<typeof PublicSpendItemSchema>

export const PublicBudgetTotalsSchema = z
  .object({
    budgetItems: z
      .array(PublicBudgetItemSchema)
      .meta({
        description:
          'An array of budget items associated with the campaign, each represented by a PublicBudgetItem object.',
        examples: [null],
      }),
    budgetTotal: z
      .number()
      .meta({
        description:
          'The total amount of the budget allocated for the campaign, expressed as a number.',
        examples: [null],
      })
      .exactOptional(),
    currencyCode: z
      .enum([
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
      ])
      .meta({
        description:
          "The currency code used for the budget and spending amounts, represented as a string. Valid values include standard currency codes such as 'USD', 'EUR', 'JPY', etc.",
        examples: [null],
      }),
    remainingBudget: z
      .number()
      .meta({
        description:
          'The remaining budget available for the campaign, calculated as the difference between the budgetTotal and spendTotal, expressed as a number.',
        examples: [null],
      })
      .exactOptional(),
    spendItems: z
      .array(PublicSpendItemSchema)
      .meta({
        description:
          'An array of spend items associated with the campaign, each represented by a PublicSpendItem object.',
        examples: [null],
      }),
    spendTotal: z
      .number()
      .meta({
        description: 'The total amount spent in the campaign, expressed as a number.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({ examples: [null] })

export type PublicBudgetTotals = z.infer<typeof PublicBudgetTotalsSchema>

export const PublicCampaignCloneInputSchema = z
  .object({
    assetsToClone: z
      .record(z.string(), z.array(z.string().meta({ examples: [null] })).meta({ examples: [null] }))
      .meta({
        description:
          'A map of asset types to be cloned, where each key is an asset type and the value is an array of asset identifiers. It is an object.',
        examples: [null],
      }),
    audience: z
      .string()
      .meta({
        description: 'The target audience for the cloned campaign. It is a string.',
        examples: [null],
      })
      .exactOptional(),
    currencyCode: z
      .string()
      .meta({
        description:
          "The currency code for the cloned campaign's budget. It is a string. This value is optional.",
        examples: [null],
      })
      .exactOptional(),
    endDate: z
      .string()
      .meta({
        description:
          'The end date for the cloned campaign. It is a string in ISO 8601 format (YYYY-MM-DD).  If omitted, this will match the start date of the source campaign.',
        examples: [null],
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The name for the new cloned campaign. It is a string. The name needs to be unique compared to other campaigns in the portal.',
        examples: [null],
      }),
    notes: z
      .string()
      .meta({
        description:
          'Additional notes or comments about the cloned campaign. It is a string. This value is optional.',
        examples: [null],
      })
      .exactOptional(),
    shouldCloneDraftNodes: z
      .boolean()
      .meta({
        description:
          'A boolean indicating whether draft nodes should be cloned. By default this is true.',
        examples: [null],
      }),
    shouldCloneEdges: z
      .boolean()
      .meta({
        description:
          'A boolean indicating whether edges should be cloned. By default this is true.',
        examples: [null],
      }),
    shouldCloneStickyNotes: z
      .boolean()
      .meta({
        description:
          'A boolean indicating whether sticky notes should be cloned. By default this is true.',
        examples: [null],
      }),
    shouldCloneTasks: z
      .boolean()
      .meta({
        description:
          'A boolean indicating whether tasks should be cloned. By default this is true.',
        examples: [null],
      }),
    shouldCloneTrackingUrls: z
      .boolean()
      .meta({
        description:
          'A boolean indicating whether tracking URLs should be cloned. By default this is true.',
        examples: [null],
      }),
    sourceCampaignGuid: z
      .string()
      .meta({
        description: 'The unique identifier of the campaign to be cloned. It is a string.',
        examples: [null],
      }),
    startDate: z
      .string()
      .meta({
        description:
          'The start date for the cloned campaign. It is a string in ISO 8601 format (YYYY-MM-DD). If omitted, this will match the start date of the source campaign.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({ examples: [null] })

export type PublicCampaignCloneInput = z.infer<typeof PublicCampaignCloneInputSchema>

export const PublicCampaignCloneResponseSchema = z
  .object({
    campaignGuid: z
      .string()
      .meta({
        description: 'The unique identifier for the newly cloned campaign.',
        examples: [null],
      }),
    status: z
      .enum(['COMPLETE', 'FAILED', 'PARTIAL_FAILURE', 'PENDING'])
      .meta({
        description:
          "The status of the cloning operation. Valid values include 'PENDING', 'COMPLETE', 'FAILED', and 'PARTIAL_FAILURE'.",
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type PublicCampaignCloneResponse = z.infer<typeof PublicCampaignCloneResponseSchema>

export const PublicSpendItemInputSchema = z
  .object({
    amount: z
      .number()
      .meta({
        description: 'The monetary value of the spend item, represented as a number.',
        examples: [null],
      }),
    description: z
      .string()
      .meta({
        description: 'A string providing additional details or context about the spend item.',
        examples: [null],
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description: 'The name of the spend item, represented as a string.',
        examples: [null],
      }),
    order: z
      .int32()
      .meta({
        description: 'An integer indicating the order or sequence of the spend item within a list.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type PublicSpendItemInput = z.infer<typeof PublicSpendItemInputSchema>

export const RevenueAttributionAggregateSchema = z
  .object({
    contactsNumber: z
      .int32()
      .meta({
        description: 'An integer representing the number of contacts associated with the campaign.',
        examples: [null],
      })
      .exactOptional(),
    currencyCode: z
      .enum([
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
      ])
      .meta({
        description:
          "A string representing the currency code for the financial amounts, following ISO 4217 standards. Valid values include currency codes like 'USD', 'EUR', 'JPY', etc.",
        examples: [null],
      })
      .exactOptional(),
    dealAmount: z
      .number()
      .meta({
        description:
          'A number representing the total amount from deals associated with the campaign.',
        examples: [null],
      })
      .exactOptional(),
    dealsNumber: z
      .int32()
      .meta({
        description: 'An integer indicating the number of deals associated with the campaign.',
        examples: [null],
      })
      .exactOptional(),
    revenueAmount: z
      .number()
      .meta({
        description: 'A number indicating the total revenue amount attributed to the campaign.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({ examples: [null] })

export type RevenueAttributionAggregate = z.infer<typeof RevenueAttributionAggregateSchema>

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
  content: { '*/*': { schema: ErrorSchema, example: null } },
}

export const getMarketingCampaigns202609Handler = defineHandler({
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
    name: z
      .string()
      .meta({ examples: [null] })
      .exactOptional(),
    properties: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string().meta({ examples: [null] })),
      )
      .meta({ examples: [null] })
      .exactOptional(),
    sort: z
      .string()
      .meta({ examples: [null] })
      .exactOptional(),
  }),
  response: CollectionResponseWithTotalPublicCampaignSchema,
})

export const postMarketingCampaigns202609Handler = defineHandler({
  json: PublicCampaignInputSchema,
  response: PublicCampaignSchema,
})

export const getMarketingCampaigns202609AssetTypesHandler = defineHandler({
  response: CollectionResponseStringNoPagingSchema,
})

export const postMarketingCampaigns202609BatchArchiveHandler = defineHandler({
  json: BatchInputPublicCampaignDeleteInputSchema,
})

export const postMarketingCampaigns202609BatchCreateHandler = defineHandler({
  json: BatchInputPublicCampaignInputSchema,
  response: z.union([
    BatchResponsePublicCampaignSchema,
    BatchResponsePublicCampaignWithErrorsSchema,
  ]),
})

export const postMarketingCampaigns202609BatchReadHandler = defineHandler({
  query: z.object({
    endDate: z
      .string()
      .meta({ examples: [null] })
      .exactOptional(),
    properties: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string().meta({ examples: [null] })),
      )
      .meta({ examples: [null] })
      .exactOptional(),
    startDate: z
      .string()
      .meta({ examples: [null] })
      .exactOptional(),
  }),
  json: BatchInputPublicCampaignReadInputSchema,
  response: z.union([
    BatchResponsePublicCampaignWithAssetsSchema,
    BatchResponsePublicCampaignWithAssetsWithErrorsSchema,
  ]),
})

export const postMarketingCampaigns202609BatchUpdateHandler = defineHandler({
  json: BatchInputPublicCampaignBatchUpdateItemSchema,
  response: z.union([
    BatchResponsePublicCampaignSchema,
    BatchResponsePublicCampaignWithErrorsSchema,
  ]),
})

export const postMarketingCampaigns202609CloneHandler = defineHandler({
  json: PublicCampaignCloneInputSchema,
  response: PublicCampaignCloneResponseSchema,
})

export const getMarketingCampaigns202609CloneAssetTypesHandler = defineHandler({
  response: CollectionResponseStringNoPagingSchema,
})

export const getMarketingCampaigns202609CloneCampaignGuidStatusHandler = defineHandler({
  param: z.object({ campaignGuid: z.string().meta({ examples: [null] }) }),
  response: PublicCampaignCloneResponseSchema,
})

export const getMarketingCampaigns202609CampaignGuidHandler = defineHandler({
  param: z.object({ campaignGuid: z.string().meta({ examples: [null] }) }),
  query: z.object({
    endDate: z
      .string()
      .meta({ examples: [null] })
      .exactOptional(),
    properties: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string().meta({ examples: [null] })),
      )
      .meta({ examples: [null] })
      .exactOptional(),
    startDate: z
      .string()
      .meta({ examples: [null] })
      .exactOptional(),
  }),
  response: PublicCampaignWithAssetsSchema,
})

export const deleteMarketingCampaigns202609CampaignGuidHandler = defineHandler({
  param: z.object({ campaignGuid: z.string().meta({ examples: [null] }) }),
})

export const patchMarketingCampaigns202609CampaignGuidHandler = defineHandler({
  param: z.object({ campaignGuid: z.string().meta({ examples: [null] }) }),
  json: PublicCampaignInputSchema,
  response: PublicCampaignSchema,
})

export const getMarketingCampaigns202609CampaignGuidAssetsAssetTypeHandler = defineHandler({
  param: z.object({
    assetType: z.string().meta({ examples: [null] }),
    campaignGuid: z.string().meta({ examples: [null] }),
  }),
  query: z.object({
    after: z
      .string()
      .meta({ examples: [null] })
      .exactOptional(),
    endDate: z
      .string()
      .meta({ examples: [null] })
      .exactOptional(),
    limit: z
      .string()
      .meta({ examples: [null] })
      .exactOptional(),
    startDate: z
      .string()
      .meta({ examples: [null] })
      .exactOptional(),
  }),
  response: CollectionResponsePublicCampaignAssetForwardPagingSchema,
})

export const putMarketingCampaigns202609CampaignGuidAssetsAssetTypeAssetIdHandler = defineHandler({
  param: z.object({
    assetId: z.string().meta({ examples: [null] }),
    assetType: z.string().meta({ examples: [null] }),
    campaignGuid: z.string().meta({ examples: [null] }),
  }),
})

export const deleteMarketingCampaigns202609CampaignGuidAssetsAssetTypeAssetIdHandler =
  defineHandler({
    param: z.object({
      assetId: z.string().meta({ examples: [null] }),
      assetType: z.string().meta({ examples: [null] }),
      campaignGuid: z.string().meta({ examples: [null] }),
    }),
  })

export const postMarketingCampaigns202609CampaignGuidBudgetHandler = defineHandler({
  param: z.object({ campaignGuid: z.string().meta({ examples: [null] }) }),
  json: PublicBudgetItemInputSchema,
  response: PublicBudgetItemSchema,
})

export const getMarketingCampaigns202609CampaignGuidBudgetTotalsHandler = defineHandler({
  param: z.object({ campaignGuid: z.string().meta({ examples: [null] }) }),
  response: PublicBudgetTotalsSchema,
})

export const getMarketingCampaigns202609CampaignGuidBudgetBudgetIdHandler = defineHandler({
  param: z.object({
    budgetId: z.coerce
      .bigint()
      .pipe(z.int64())
      .meta({ examples: [null] }),
    campaignGuid: z.string().meta({ examples: [null] }),
  }),
  response: PublicBudgetItemSchema,
})

export const putMarketingCampaigns202609CampaignGuidBudgetBudgetIdHandler = defineHandler({
  param: z.object({
    budgetId: z.coerce
      .bigint()
      .pipe(z.int64())
      .meta({ examples: [null] }),
    campaignGuid: z.string().meta({ examples: [null] }),
  }),
  json: PublicBudgetItemInputSchema,
  response: PublicBudgetItemSchema,
})

export const deleteMarketingCampaigns202609CampaignGuidBudgetBudgetIdHandler = defineHandler({
  param: z.object({
    budgetId: z.coerce
      .bigint()
      .pipe(z.int64())
      .meta({ examples: [null] }),
    campaignGuid: z.string().meta({ examples: [null] }),
  }),
})

export const getMarketingCampaigns202609CampaignGuidReportsContactsContactTypeHandler =
  defineHandler({
    param: z.object({
      campaignGuid: z.string().meta({ examples: [null] }),
      contactType: z.string().meta({ examples: [null] }),
    }),
    query: z.object({
      after: z
        .string()
        .meta({ examples: [null] })
        .exactOptional(),
      endDate: z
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
      startDate: z
        .string()
        .meta({ examples: [null] })
        .exactOptional(),
    }),
    response: CollectionResponseContactReferenceForwardPagingSchema,
  })

export const getMarketingCampaigns202609CampaignGuidReportsMetricsHandler = defineHandler({
  param: z.object({ campaignGuid: z.string().meta({ examples: [null] }) }),
  query: z.object({
    endDate: z
      .string()
      .meta({ examples: [null] })
      .exactOptional(),
    startDate: z
      .string()
      .meta({ examples: [null] })
      .exactOptional(),
  }),
  response: MetricsCountersSchema,
})

export const getMarketingCampaigns202609CampaignGuidReportsRevenueHandler = defineHandler({
  param: z.object({ campaignGuid: z.string().meta({ examples: [null] }) }),
  query: z.object({
    attributionModel: z
      .string()
      .meta({ examples: [null] })
      .exactOptional(),
    endDate: z
      .string()
      .meta({ examples: [null] })
      .exactOptional(),
    startDate: z
      .string()
      .meta({ examples: [null] })
      .exactOptional(),
  }),
  response: RevenueAttributionAggregateSchema,
})

export const postMarketingCampaigns202609CampaignGuidSpendHandler = defineHandler({
  param: z.object({ campaignGuid: z.string().meta({ examples: [null] }) }),
  json: PublicSpendItemInputSchema,
  response: PublicSpendItemSchema,
})

export const getMarketingCampaigns202609CampaignGuidSpendSpendIdHandler = defineHandler({
  param: z.object({
    campaignGuid: z.string().meta({ examples: [null] }),
    spendId: z.coerce
      .bigint()
      .pipe(z.int64())
      .meta({ examples: [null] }),
  }),
  response: PublicSpendItemSchema,
})

export const putMarketingCampaigns202609CampaignGuidSpendSpendIdHandler = defineHandler({
  param: z.object({
    campaignGuid: z.string().meta({ examples: [null] }),
    spendId: z.coerce
      .bigint()
      .pipe(z.int64())
      .meta({ examples: [null] }),
  }),
  json: PublicSpendItemInputSchema,
  response: PublicSpendItemSchema,
})

export const deleteMarketingCampaigns202609CampaignGuidSpendSpendIdHandler = defineHandler({
  param: z.object({
    campaignGuid: z.string().meta({ examples: [null] }),
    spendId: z.coerce
      .bigint()
      .pipe(z.int64())
      .meta({ examples: [null] }),
  }),
})
