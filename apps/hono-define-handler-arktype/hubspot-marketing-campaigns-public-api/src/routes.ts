import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const PublicCampaignBatchUpdateItemSchema = type({
  id: type('string').describe(
    'The unique identifier for the campaign to be updated. It is a string.',
  ),
  properties: type({ '[string]': 'string' }).describe(
    'An object containing key-value pairs of the campaign properties to be updated. Each key is a property name, and each value is the new value for that property, represented as a string.',
  ),
})

export type PublicCampaignBatchUpdateItem = typeof PublicCampaignBatchUpdateItemSchema.infer

export const BatchInputPublicCampaignBatchUpdateItemSchema = type({
  inputs: type(PublicCampaignBatchUpdateItemSchema)
    .array()
    .describe(
      'An array of PublicCampaignBatchUpdateItem objects, each containing the details required to update a specific campaign.',
    ),
})

export type BatchInputPublicCampaignBatchUpdateItem =
  typeof BatchInputPublicCampaignBatchUpdateItemSchema.infer

export const PublicCampaignDeleteInputSchema = type({
  id: type('string').describe(
    'The unique identifier of the campaign to be deleted. It is a string.',
  ),
})

export type PublicCampaignDeleteInput = typeof PublicCampaignDeleteInputSchema.infer

export const BatchInputPublicCampaignDeleteInputSchema = type({
  inputs: type(PublicCampaignDeleteInputSchema)
    .array()
    .describe(
      "An array of PublicCampaignDeleteInput objects, each representing a campaign to be deleted. Each object must include the campaign's unique identifier.",
    ),
})

export type BatchInputPublicCampaignDeleteInput =
  typeof BatchInputPublicCampaignDeleteInputSchema.infer

export const PublicCampaignInputSchema = type({
  properties: type({ '[string]': 'string' }).describe(
    "An object containing key-value pairs where each key is a property name and each value is a string representing the property's value. This object holds the various attributes of the campaign.",
  ),
})

export type PublicCampaignInput = typeof PublicCampaignInputSchema.infer

export const BatchInputPublicCampaignInputSchema = type({
  inputs: type(PublicCampaignInputSchema)
    .array()
    .describe(
      'An array of PublicCampaignInput objects, each representing the properties of a campaign to be created. This is a required field.',
    ),
})

export type BatchInputPublicCampaignInput = typeof BatchInputPublicCampaignInputSchema.infer

export const PublicCampaignReadInputSchema = type({
  id: type('string').describe(
    'The unique identifier for the campaign. It is a string and is required to retrieve the campaign details.',
  ),
})

export type PublicCampaignReadInput = typeof PublicCampaignReadInputSchema.infer

export const BatchInputPublicCampaignReadInputSchema = type({
  inputs: type(PublicCampaignReadInputSchema)
    .array()
    .describe(
      'An array of PublicCampaignReadInput objects, each containing the ID of a campaign to be read. This property is required.',
    ),
})

export type BatchInputPublicCampaignReadInput = typeof BatchInputPublicCampaignReadInputSchema.infer

export const PublicBusinessUnitSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The unique identifier for the business unit, represented as a 64-bit integer.'),
})

export type PublicBusinessUnit = typeof PublicBusinessUnitSchema.infer

export const PublicCampaignSchema = type({
  businessUnits: type(PublicBusinessUnitSchema)
    .array()
    .describe(
      'An array of business units associated with the campaign, where each business unit is represented by its unique identifier.',
    ),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the campaign was created, in ISO 8601 format.'),
  id: type('string').describe('The unique identifier for the campaign.'),
  properties: type({ '[string]': 'string' }).describe(
    'A map of custom property names to their values, representing specific attributes of the campaign.',
  ),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the campaign was last updated, in ISO 8601 format.'),
})

export type PublicCampaign = typeof PublicCampaignSchema.infer

export const BatchResponsePublicCampaignSchema = type({
  completedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the batch operation was completed, in ISO 8601 format.'),
  'links?': type({ '[string]': 'string' }).describe(
    'A map of link names to associated URIs that provide additional information related to the batch operation.',
  ),
  'requestedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the batch operation was requested, in ISO 8601 format.'),
  results: type(PublicCampaignSchema)
    .array()
    .describe(
      'An array of public campaign objects that represent the results of the batch operation.',
    ),
  startedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the batch operation started, in ISO 8601 format.'),
  status: type("'CANCELED' | 'COMPLETE' | 'PENDING' | 'PROCESSING'").describe(
    "The current status of the batch operation. Valid values include 'PENDING', 'PROCESSING', 'CANCELED', and 'COMPLETE'.",
  ),
})

export type BatchResponsePublicCampaign = typeof BatchResponsePublicCampaignSchema.infer

export const NextPageSchema = type({
  after: type('string').describe(
    'A string token that serves as the paging cursor, indicating the position after the last successfully read resource.',
  ),
  'link?': type('string').describe(
    'A string URL that provides a link to the next page of results.',
  ),
}).describe(
  'Specifies the paging information needed to retrieve the next set of results in a paginated API response',
)

export type NextPage = typeof NextPageSchema.infer

export const PreviousPageSchema = type({
  before: type('string').describe(
    'A string token used to identify the position before the current page in the paginated results.',
  ),
  'link?': type('string').describe(
    'A URL string that provides a link to the previous page of results.',
  ),
}).describe(
  'specifies the paging information needed to retrieve the previous set of results in a paginated API response',
)

export type PreviousPage = typeof PreviousPageSchema.infer

export const PagingSchema = type({ 'next?': NextPageSchema, 'prev?': PreviousPageSchema }).describe(
  'Represents the pagination information for navigating through a list of results in the API. It provides details on how to access the previous or next set of results.',
)

export type Paging = typeof PagingSchema.infer

export const PublicCampaignAssetSchema = type({
  id: type('string').describe(
    'The unique identifier for the campaign asset, represented as a string.',
  ),
  'metrics?': type({ '[string]': 'number' }).describe(
    'A collection of performance metrics for the campaign asset, represented as a map where each key is a metric name and each value is a number.',
  ),
  'name?': type('string').describe('The name of the campaign asset, represented as a string.'),
})

export type PublicCampaignAsset = typeof PublicCampaignAssetSchema.infer

export const CollectionResponsePublicCampaignAssetSchema = type({
  'paging?': PagingSchema,
  results: type(PublicCampaignAssetSchema)
    .array()
    .describe(
      'An array of PublicCampaignAsset objects, each representing an individual campaign asset.',
    ),
})

export type CollectionResponsePublicCampaignAsset =
  typeof CollectionResponsePublicCampaignAssetSchema.infer

export const PublicCampaignWithAssetsSchema = type({
  assets: type({ '[string]': CollectionResponsePublicCampaignAssetSchema }).describe(
    'A map of asset types to their respective collections of campaign assets, represented by CollectionResponsePublicCampaignAsset objects.',
  ),
  businessUnits: type(PublicBusinessUnitSchema)
    .array()
    .describe(
      'An array of business units associated with the campaign, each represented by a PublicBusinessUnit object.',
    ),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the campaign was created, in ISO 8601 format.'),
  id: type('string').describe('The unique identifier for the campaign, represented as a string.'),
  properties: type({ '[string]': 'string' }).describe(
    'A map of custom property names to their values, where each value is a string.',
  ),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the campaign was last updated, in ISO 8601 format.'),
})

export type PublicCampaignWithAssets = typeof PublicCampaignWithAssetsSchema.infer

export const BatchResponsePublicCampaignWithAssetsSchema = type({
  completedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the batch operation was completed, in ISO 8601 format.'),
  'links?': type({ '[string]': 'string' }).describe(
    'A map of link names to associated URIs, providing additional resources or documentation related to the batch operation.',
  ),
  'requestedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the batch operation was requested, in ISO 8601 format.'),
  results: type(PublicCampaignWithAssetsSchema)
    .array()
    .describe(
      'An array of PublicCampaignWithAssets objects, representing the campaigns involved in the batch operation.',
    ),
  startedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the batch operation started, in ISO 8601 format.'),
  status: type("'CANCELED' | 'COMPLETE' | 'PENDING' | 'PROCESSING'").describe(
    "The current status of the batch operation. Valid values include 'PENDING', 'PROCESSING', 'CANCELED', and 'COMPLETE'.",
  ),
})

export type BatchResponsePublicCampaignWithAssets =
  typeof BatchResponsePublicCampaignWithAssetsSchema.infer

export const ErrorDetailSchema = type({
  'code?': type('string').describe(
    'The status code associated with the error detail. This is a string.',
  ),
  'context?': type({ '[string]': 'string[]' }).describe(
    'Context about the error condition, provided as an object where each key is a context name and the value is an array of strings providing additional information.',
  ),
  'in?': type('string').describe(
    'The name of the field or parameter in which the error was found. This is a string.',
  ),
  message: type('string').describe(
    'A human readable message describing the error along with remediation steps where appropriate. This is a string.',
  ),
  'subCategory?': type('string').describe(
    'A specific category that contains more specific detail about the error. This is a string.',
  ),
}).describe(
  'Represents detailed information about an error that occurred in the API. This component is used to provide additional context and specifics about errors, typically as part of an error response.',
)

export type ErrorDetail = typeof ErrorDetailSchema.infer

export const StandardErrorSchema = type({
  category: type('string').describe('A string categorizing the type of error.'),
  context: type({ '[string]': 'string[]' }).describe(
    'An object containing additional context about the error, with keys as context names and values as arrays of strings.',
  ),
  errors: type(ErrorDetailSchema)
    .array()
    .describe('An array of ErrorDetail objects providing further information about the error.'),
  'id?': type('string').describe('A string representing a unique identifier for the error.'),
  links: type({ '[string]': 'string' }).describe(
    'An object mapping link names to associated URIs that contain documentation or remediation steps related to the error.',
  ),
  message: type('string').describe(
    'A string containing a human-readable message describing the error.',
  ),
  status: type('string').describe('A string indicating the status of the error.'),
  'subCategory?': type({}).describe(
    'An object providing more specific categorization of the error.',
  ),
}).describe('Ye olde error')

export type StandardError = typeof StandardErrorSchema.infer

export const BatchResponsePublicCampaignWithAssetsWithErrorsSchema = type({
  completedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the batch operation was completed, in ISO 8601 format.'),
  'errors?': type(StandardErrorSchema)
    .array()
    .describe(
      'An array of errors that occurred during the batch operation, each described by a standard error object.',
    ),
  'links?': type({ '[string]': 'string' }).describe(
    'A map of link names to associated URIs that provide additional information about the batch operation.',
  ),
  'numErrors?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of errors that occurred during the batch operation.',
  ),
  'requestedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the batch operation was requested, in ISO 8601 format.'),
  results: type(PublicCampaignWithAssetsSchema)
    .array()
    .describe(
      'An array of campaigns with their associated assets that were processed in the batch operation.',
    ),
  startedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the batch operation started, in ISO 8601 format.'),
  status: type("'CANCELED' | 'COMPLETE' | 'PENDING' | 'PROCESSING'").describe(
    "The current status of the batch operation. Valid values include 'PENDING', 'PROCESSING', 'CANCELED', and 'COMPLETE'.",
  ),
})

export type BatchResponsePublicCampaignWithAssetsWithErrors =
  typeof BatchResponsePublicCampaignWithAssetsWithErrorsSchema.infer

export const BatchResponsePublicCampaignWithErrorsSchema = type({
  completedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the batch operation was completed, in ISO 8601 format.'),
  'errors?': type(StandardErrorSchema)
    .array()
    .describe(
      'An array of standard error objects detailing any errors that occurred during the batch operation.',
    ),
  'links?': type({ '[string]': 'string' }).describe(
    'A map of link names to associated URIs, providing additional information or actions related to the batch operation.',
  ),
  'numErrors?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of errors encountered during the batch operation.',
  ),
  'requestedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the batch operation was requested, in ISO 8601 format.'),
  results: type(PublicCampaignSchema)
    .array()
    .describe(
      'An array of public campaign objects representing the results of the batch operation.',
    ),
  startedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the batch operation started, in ISO 8601 format.'),
  status: type("'CANCELED' | 'COMPLETE' | 'PENDING' | 'PROCESSING'").describe(
    "The current status of the batch operation. Valid values include 'PENDING', 'PROCESSING', 'CANCELED', and 'COMPLETE'.",
  ),
})

export type BatchResponsePublicCampaignWithErrors =
  typeof BatchResponsePublicCampaignWithErrorsSchema.infer

export const ForwardPagingSchema = type({ 'next?': NextPageSchema }).describe(
  'Paging information for forward-only pagination. Contains the next page reference when more results are available; omitted or empty on the last page.',
)

export type ForwardPaging = typeof ForwardPagingSchema.infer

export const ContactReferenceSchema = type({
  id: type('string').describe(
    'The unique identifier for the contact reference, represented as a string.',
  ),
})

export type ContactReference = typeof ContactReferenceSchema.infer

export const CollectionResponseContactReferenceForwardPagingSchema = type({
  'paging?': ForwardPagingSchema,
  results: type(ContactReferenceSchema)
    .array()
    .describe(
      'An array of contact references, each representing a contact associated with the campaign. Each item in the array is a ContactReference object.',
    ),
})

export type CollectionResponseContactReferenceForwardPaging =
  typeof CollectionResponseContactReferenceForwardPagingSchema.infer

export const CollectionResponsePublicCampaignAssetForwardPagingSchema = type({
  'paging?': ForwardPagingSchema,
  results: type(PublicCampaignAssetSchema)
    .array()
    .describe('An array of PublicCampaignAsset objects, each representing a campaign asset.'),
})

export type CollectionResponsePublicCampaignAssetForwardPaging =
  typeof CollectionResponsePublicCampaignAssetForwardPagingSchema.infer

export const CollectionResponseStringNoPagingSchema = type({
  results: type('string[]').describe(
    'An array of strings representing the collection of results returned by the API. Each item in the array is a string.',
  ),
})

export type CollectionResponseStringNoPaging = typeof CollectionResponseStringNoPagingSchema.infer

export const CollectionResponseWithTotalPublicCampaignSchema = type({
  'paging?': PagingSchema,
  results: type(PublicCampaignSchema)
    .array()
    .describe(
      'An array of PublicCampaign objects, each representing a campaign with its associated details.',
    ),
  total: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer representing the total number of campaigns available.',
  ),
})

export type CollectionResponseWithTotalPublicCampaign =
  typeof CollectionResponseWithTotalPublicCampaignSchema.infer

export const ErrorSchema = type({
  category: type('string').describe('The error category, represented as a string.'),
  'context?': type({ '[string]': 'string[]' }).describe(
    'An object providing context about the error condition, where each key is a string and each value is an array of strings.',
  ),
  correlationId: type('string.uuid').describe(
    'A unique identifier for the request, formatted as a UUID. This should be included with any error reports or support tickets.',
  ),
  'errors?': type(ErrorDetailSchema)
    .array()
    .describe(
      'An array providing further information about the error, with each item being an ErrorDetail object.',
    ),
  'links?': type({ '[string]': 'string' }).describe(
    'A map of link names to associated URIs containing documentation about the error or recommended remediation steps, represented as an object with string values.',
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

export const MetricsCountersSchema = type({
  influencedContacts: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of contacts that were influenced by the campaign. This is an integer value.',
  ),
  newContactsFirstTouch: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'The number of new contacts that had their first interaction with the campaign. This is an integer value.',
  ),
  newContactsLastTouch: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'The number of new contacts that had their last interaction with the campaign. This is an integer value.',
  ),
  sessions: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of sessions associated with the campaign. This is an integer value.',
  ),
})

export type MetricsCounters = typeof MetricsCountersSchema.infer

export const PublicBudgetItemSchema = type({
  amount: type('number').describe(
    'The financial amount allocated to this budget item, represented as a number.',
  ),
  createdAt: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('A Unix timestamp in milliseconds indicating when this budget item was created.'),
  'description?': type('string').describe(
    'A description of the budget item, represented as a string.',
  ),
  id: type('string').describe(
    'The unique identifier for this budget item, represented as a string.',
  ),
  name: type('string').describe('The name of the budget item, represented as a string.'),
  order: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer representing the order or sequence of this budget item within the campaign.',
  ),
  updatedAt: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'A Unix timestamp in milliseconds indicating when this budget item was last updated.',
    ),
})

export type PublicBudgetItem = typeof PublicBudgetItemSchema.infer

export const PublicBudgetItemInputSchema = type({
  amount: type('number').describe(
    'The monetary value of the budget item, represented as a number.',
  ),
  'description?': type('string').describe(
    'A string providing additional details about the budget item.',
  ),
  name: type('string').describe(
    'The name of the budget item. It is a string that identifies the budget item.',
  ),
  order: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer indicating the order or sequence of the budget item.',
  ),
})

export type PublicBudgetItemInput = typeof PublicBudgetItemInputSchema.infer

export const PublicSpendItemSchema = type({
  amount: type('number').describe(
    'The financial amount associated with the spend item, represented as a number.',
  ),
  createdAt: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('A Unix timestamp in milliseconds indicating when the spend item was created.'),
  'description?': type('string').describe(
    'A string providing additional details about the spend item.',
  ),
  id: type('string').describe('The unique identifier for the spend item, represented as a string.'),
  name: type('string').describe('The name of the spend item, represented as a string.'),
  order: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer indicating the order or sequence of the spend item.',
  ),
  updatedAt: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('A Unix timestamp in milliseconds indicating when the spend item was last updated.'),
})

export type PublicSpendItem = typeof PublicSpendItemSchema.infer

export const PublicBudgetTotalsSchema = type({
  budgetItems: type(PublicBudgetItemSchema)
    .array()
    .describe(
      'An array of budget items associated with the campaign, each represented by a PublicBudgetItem object.',
    ),
  'budgetTotal?': type('number').describe(
    'The total amount of the budget allocated for the campaign, expressed as a number.',
  ),
  currencyCode: type
    .enumerated(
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
    )
    .describe(
      "The currency code used for the budget and spending amounts, represented as a string. Valid values include standard currency codes such as 'USD', 'EUR', 'JPY', etc.",
    ),
  'remainingBudget?': type('number').describe(
    'The remaining budget available for the campaign, calculated as the difference between the budgetTotal and spendTotal, expressed as a number.',
  ),
  spendItems: type(PublicSpendItemSchema)
    .array()
    .describe(
      'An array of spend items associated with the campaign, each represented by a PublicSpendItem object.',
    ),
  'spendTotal?': type('number').describe(
    'The total amount spent in the campaign, expressed as a number.',
  ),
})

export type PublicBudgetTotals = typeof PublicBudgetTotalsSchema.infer

export const PublicCampaignCloneInputSchema = type({
  assetsToClone: type({ '[string]': 'string[]' }).describe(
    'A map of asset types to be cloned, where each key is an asset type and the value is an array of asset identifiers. It is an object.',
  ),
  'audience?': type('string').describe(
    'The target audience for the cloned campaign. It is a string.',
  ),
  'currencyCode?': type('string').describe(
    "The currency code for the cloned campaign's budget. It is a string. This value is optional.",
  ),
  'endDate?': type('string').describe(
    'The end date for the cloned campaign. It is a string in ISO 8601 format (YYYY-MM-DD).  If omitted, this will match the start date of the source campaign.',
  ),
  name: type('string').describe(
    'The name for the new cloned campaign. It is a string. The name needs to be unique compared to other campaigns in the portal.',
  ),
  'notes?': type('string').describe(
    'Additional notes or comments about the cloned campaign. It is a string. This value is optional.',
  ),
  shouldCloneDraftNodes: type('boolean').describe(
    'A boolean indicating whether draft nodes should be cloned. By default this is true.',
  ),
  shouldCloneEdges: type('boolean').describe(
    'A boolean indicating whether edges should be cloned. By default this is true.',
  ),
  shouldCloneStickyNotes: type('boolean').describe(
    'A boolean indicating whether sticky notes should be cloned. By default this is true.',
  ),
  shouldCloneTasks: type('boolean').describe(
    'A boolean indicating whether tasks should be cloned. By default this is true.',
  ),
  shouldCloneTrackingUrls: type('boolean').describe(
    'A boolean indicating whether tracking URLs should be cloned. By default this is true.',
  ),
  sourceCampaignGuid: type('string').describe(
    'The unique identifier of the campaign to be cloned. It is a string.',
  ),
  'startDate?': type('string').describe(
    'The start date for the cloned campaign. It is a string in ISO 8601 format (YYYY-MM-DD). If omitted, this will match the start date of the source campaign.',
  ),
})

export type PublicCampaignCloneInput = typeof PublicCampaignCloneInputSchema.infer

export const PublicCampaignCloneResponseSchema = type({
  campaignGuid: type('string').describe('The unique identifier for the newly cloned campaign.'),
  status: type("'COMPLETE' | 'FAILED' | 'PARTIAL_FAILURE' | 'PENDING'").describe(
    "The status of the cloning operation. Valid values include 'PENDING', 'COMPLETE', 'FAILED', and 'PARTIAL_FAILURE'.",
  ),
})

export type PublicCampaignCloneResponse = typeof PublicCampaignCloneResponseSchema.infer

export const PublicSpendItemInputSchema = type({
  amount: type('number').describe('The monetary value of the spend item, represented as a number.'),
  'description?': type('string').describe(
    'A string providing additional details or context about the spend item.',
  ),
  name: type('string').describe('The name of the spend item, represented as a string.'),
  order: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer indicating the order or sequence of the spend item within a list.',
  ),
})

export type PublicSpendItemInput = typeof PublicSpendItemInputSchema.infer

export const RevenueAttributionAggregateSchema = type({
  'contactsNumber?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer representing the number of contacts associated with the campaign.',
  ),
  'currencyCode?': type
    .enumerated(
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
    )
    .describe(
      "A string representing the currency code for the financial amounts, following ISO 4217 standards. Valid values include currency codes like 'USD', 'EUR', 'JPY', etc.",
    ),
  'dealAmount?': type('number').describe(
    'A number representing the total amount from deals associated with the campaign.',
  ),
  'dealsNumber?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer indicating the number of deals associated with the campaign.',
  ),
  'revenueAmount?': type('number').describe(
    'A number indicating the total revenue amount attributed to the campaign.',
  ),
})

export type RevenueAttributionAggregate = typeof RevenueAttributionAggregateSchema.infer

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
  query: {
    '~standard': type({
      'after?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'name?': 'string',
      'properties?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'sort?': 'string',
    })['~standard'],
  },
  response: { '~standard': CollectionResponseWithTotalPublicCampaignSchema['~standard'] },
})

export const postMarketingCampaigns202609Handler = defineHandler({
  json: { '~standard': PublicCampaignInputSchema['~standard'] },
  response: { '~standard': PublicCampaignSchema['~standard'] },
})

export const getMarketingCampaigns202609AssetTypesHandler = defineHandler({
  response: { '~standard': CollectionResponseStringNoPagingSchema['~standard'] },
})

export const postMarketingCampaigns202609BatchArchiveHandler = defineHandler({
  json: { '~standard': BatchInputPublicCampaignDeleteInputSchema['~standard'] },
})

export const postMarketingCampaigns202609BatchCreateHandler = defineHandler({
  json: { '~standard': BatchInputPublicCampaignInputSchema['~standard'] },
  response: {
    '~standard': type(BatchResponsePublicCampaignSchema).or(
      BatchResponsePublicCampaignWithErrorsSchema,
    )['~standard'],
  },
})

export const postMarketingCampaigns202609BatchReadHandler = defineHandler({
  query: {
    '~standard': type({
      'endDate?': 'string',
      'properties?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'startDate?': 'string',
    })['~standard'],
  },
  json: { '~standard': BatchInputPublicCampaignReadInputSchema['~standard'] },
  response: {
    '~standard': type(BatchResponsePublicCampaignWithAssetsSchema).or(
      BatchResponsePublicCampaignWithAssetsWithErrorsSchema,
    )['~standard'],
  },
})

export const postMarketingCampaigns202609BatchUpdateHandler = defineHandler({
  json: { '~standard': BatchInputPublicCampaignBatchUpdateItemSchema['~standard'] },
  response: {
    '~standard': type(BatchResponsePublicCampaignSchema).or(
      BatchResponsePublicCampaignWithErrorsSchema,
    )['~standard'],
  },
})

export const postMarketingCampaigns202609CloneHandler = defineHandler({
  json: { '~standard': PublicCampaignCloneInputSchema['~standard'] },
  response: { '~standard': PublicCampaignCloneResponseSchema['~standard'] },
})

export const getMarketingCampaigns202609CloneAssetTypesHandler = defineHandler({
  response: { '~standard': CollectionResponseStringNoPagingSchema['~standard'] },
})

export const getMarketingCampaigns202609CloneCampaignGuidStatusHandler = defineHandler({
  param: { '~standard': type({ campaignGuid: 'string' })['~standard'] },
  response: { '~standard': PublicCampaignCloneResponseSchema['~standard'] },
})

export const getMarketingCampaigns202609CampaignGuidHandler = defineHandler({
  param: { '~standard': type({ campaignGuid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'endDate?': 'string',
      'properties?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'startDate?': 'string',
    })['~standard'],
  },
  response: { '~standard': PublicCampaignWithAssetsSchema['~standard'] },
})

export const deleteMarketingCampaigns202609CampaignGuidHandler = defineHandler({
  param: { '~standard': type({ campaignGuid: 'string' })['~standard'] },
})

export const patchMarketingCampaigns202609CampaignGuidHandler = defineHandler({
  param: { '~standard': type({ campaignGuid: 'string' })['~standard'] },
  json: { '~standard': PublicCampaignInputSchema['~standard'] },
  response: { '~standard': PublicCampaignSchema['~standard'] },
})

export const getMarketingCampaigns202609CampaignGuidAssetsAssetTypeHandler = defineHandler({
  param: { '~standard': type({ assetType: 'string', campaignGuid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'after?': 'string',
      'endDate?': 'string',
      'limit?': 'string',
      'startDate?': 'string',
    })['~standard'],
  },
  response: { '~standard': CollectionResponsePublicCampaignAssetForwardPagingSchema['~standard'] },
})

export const putMarketingCampaigns202609CampaignGuidAssetsAssetTypeAssetIdHandler = defineHandler({
  param: {
    '~standard': type({ assetId: 'string', assetType: 'string', campaignGuid: 'string' })[
      '~standard'
    ],
  },
})

export const deleteMarketingCampaigns202609CampaignGuidAssetsAssetTypeAssetIdHandler =
  defineHandler({
    param: {
      '~standard': type({ assetId: 'string', assetType: 'string', campaignGuid: 'string' })[
        '~standard'
      ],
    },
  })

export const postMarketingCampaigns202609CampaignGuidBudgetHandler = defineHandler({
  param: { '~standard': type({ campaignGuid: 'string' })['~standard'] },
  json: { '~standard': PublicBudgetItemInputSchema['~standard'] },
  response: { '~standard': PublicBudgetItemSchema['~standard'] },
})

export const getMarketingCampaigns202609CampaignGuidBudgetTotalsHandler = defineHandler({
  param: { '~standard': type({ campaignGuid: 'string' })['~standard'] },
  response: { '~standard': PublicBudgetTotalsSchema['~standard'] },
})

export const getMarketingCampaigns202609CampaignGuidBudgetBudgetIdHandler = defineHandler({
  param: {
    '~standard': type({
      budgetId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      campaignGuid: 'string',
    })['~standard'],
  },
  response: { '~standard': PublicBudgetItemSchema['~standard'] },
})

export const putMarketingCampaigns202609CampaignGuidBudgetBudgetIdHandler = defineHandler({
  param: {
    '~standard': type({
      budgetId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      campaignGuid: 'string',
    })['~standard'],
  },
  json: { '~standard': PublicBudgetItemInputSchema['~standard'] },
  response: { '~standard': PublicBudgetItemSchema['~standard'] },
})

export const deleteMarketingCampaigns202609CampaignGuidBudgetBudgetIdHandler = defineHandler({
  param: {
    '~standard': type({
      budgetId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      campaignGuid: 'string',
    })['~standard'],
  },
})

export const getMarketingCampaigns202609CampaignGuidReportsContactsContactTypeHandler =
  defineHandler({
    param: { '~standard': type({ campaignGuid: 'string', contactType: 'string' })['~standard'] },
    query: {
      '~standard': type({
        'after?': 'string',
        'endDate?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'startDate?': 'string',
      })['~standard'],
    },
    response: { '~standard': CollectionResponseContactReferenceForwardPagingSchema['~standard'] },
  })

export const getMarketingCampaigns202609CampaignGuidReportsMetricsHandler = defineHandler({
  param: { '~standard': type({ campaignGuid: 'string' })['~standard'] },
  query: { '~standard': type({ 'endDate?': 'string', 'startDate?': 'string' })['~standard'] },
  response: { '~standard': MetricsCountersSchema['~standard'] },
})

export const getMarketingCampaigns202609CampaignGuidReportsRevenueHandler = defineHandler({
  param: { '~standard': type({ campaignGuid: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'attributionModel?': 'string',
      'endDate?': 'string',
      'startDate?': 'string',
    })['~standard'],
  },
  response: { '~standard': RevenueAttributionAggregateSchema['~standard'] },
})

export const postMarketingCampaigns202609CampaignGuidSpendHandler = defineHandler({
  param: { '~standard': type({ campaignGuid: 'string' })['~standard'] },
  json: { '~standard': PublicSpendItemInputSchema['~standard'] },
  response: { '~standard': PublicSpendItemSchema['~standard'] },
})

export const getMarketingCampaigns202609CampaignGuidSpendSpendIdHandler = defineHandler({
  param: {
    '~standard': type({
      campaignGuid: 'string',
      spendId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': PublicSpendItemSchema['~standard'] },
})

export const putMarketingCampaigns202609CampaignGuidSpendSpendIdHandler = defineHandler({
  param: {
    '~standard': type({
      campaignGuid: 'string',
      spendId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  json: { '~standard': PublicSpendItemInputSchema['~standard'] },
  response: { '~standard': PublicSpendItemSchema['~standard'] },
})

export const deleteMarketingCampaigns202609CampaignGuidSpendSpendIdHandler = defineHandler({
  param: {
    '~standard': type({
      campaignGuid: 'string',
      spendId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
})
