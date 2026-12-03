import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const PublicCampaignBatchUpdateItemSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.description('The unique identifier for the campaign to be updated. It is a string.'),
      v.metadata({ examples: [null] }),
    ),
    properties: v.pipe(
      v.record(v.string(), v.pipe(v.string(), v.metadata({ examples: [null] }))),
      v.description(
        'An object containing key-value pairs of the campaign properties to be updated. Each key is a property name, and each value is the new value for that property, represented as a string.',
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type PublicCampaignBatchUpdateItem = v.InferOutput<
  typeof PublicCampaignBatchUpdateItemSchema
>

export const BatchInputPublicCampaignBatchUpdateItemSchema = v.pipe(
  v.object({
    inputs: v.pipe(
      v.array(PublicCampaignBatchUpdateItemSchema),
      v.description(
        'An array of PublicCampaignBatchUpdateItem objects, each containing the details required to update a specific campaign.',
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type BatchInputPublicCampaignBatchUpdateItem = v.InferOutput<
  typeof BatchInputPublicCampaignBatchUpdateItemSchema
>

export const PublicCampaignDeleteInputSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.description('The unique identifier of the campaign to be deleted. It is a string.'),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type PublicCampaignDeleteInput = v.InferOutput<typeof PublicCampaignDeleteInputSchema>

export const BatchInputPublicCampaignDeleteInputSchema = v.pipe(
  v.object({
    inputs: v.pipe(
      v.array(PublicCampaignDeleteInputSchema),
      v.description(
        "An array of PublicCampaignDeleteInput objects, each representing a campaign to be deleted. Each object must include the campaign's unique identifier.",
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type BatchInputPublicCampaignDeleteInput = v.InferOutput<
  typeof BatchInputPublicCampaignDeleteInputSchema
>

export const PublicCampaignInputSchema = v.pipe(
  v.object({
    properties: v.pipe(
      v.record(v.string(), v.pipe(v.string(), v.metadata({ examples: [null] }))),
      v.description(
        "An object containing key-value pairs where each key is a property name and each value is a string representing the property's value. This object holds the various attributes of the campaign.",
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type PublicCampaignInput = v.InferOutput<typeof PublicCampaignInputSchema>

export const BatchInputPublicCampaignInputSchema = v.pipe(
  v.object({
    inputs: v.pipe(
      v.array(PublicCampaignInputSchema),
      v.description(
        'An array of PublicCampaignInput objects, each representing the properties of a campaign to be created. This is a required field.',
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type BatchInputPublicCampaignInput = v.InferOutput<
  typeof BatchInputPublicCampaignInputSchema
>

export const PublicCampaignReadInputSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.description(
        'The unique identifier for the campaign. It is a string and is required to retrieve the campaign details.',
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type PublicCampaignReadInput = v.InferOutput<typeof PublicCampaignReadInputSchema>

export const BatchInputPublicCampaignReadInputSchema = v.pipe(
  v.object({
    inputs: v.pipe(
      v.array(PublicCampaignReadInputSchema),
      v.description(
        'An array of PublicCampaignReadInput objects, each containing the ID of a campaign to be read. This property is required.',
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type BatchInputPublicCampaignReadInput = v.InferOutput<
  typeof BatchInputPublicCampaignReadInputSchema
>

export const PublicBusinessUnitSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'The unique identifier for the business unit, represented as a 64-bit integer.',
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type PublicBusinessUnit = v.InferOutput<typeof PublicBusinessUnitSchema>

export const PublicCampaignSchema = v.pipe(
  v.object({
    businessUnits: v.pipe(
      v.array(PublicBusinessUnitSchema),
      v.description(
        'An array of business units associated with the campaign, where each business unit is represented by its unique identifier.',
      ),
      v.metadata({ examples: [null] }),
    ),
    createdAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date and time when the campaign was created, in ISO 8601 format.'),
      v.metadata({ examples: [null] }),
    ),
    id: v.pipe(
      v.string(),
      v.description('The unique identifier for the campaign.'),
      v.metadata({ examples: [null] }),
    ),
    properties: v.pipe(
      v.record(v.string(), v.pipe(v.string(), v.metadata({ examples: [null] }))),
      v.description(
        'A map of custom property names to their values, representing specific attributes of the campaign.',
      ),
      v.metadata({ examples: [null] }),
    ),
    updatedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date and time when the campaign was last updated, in ISO 8601 format.'),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type PublicCampaign = v.InferOutput<typeof PublicCampaignSchema>

export const BatchResponsePublicCampaignSchema = v.pipe(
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
          'A map of link names to associated URIs that provide additional information related to the batch operation.',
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
      v.array(PublicCampaignSchema),
      v.description(
        'An array of public campaign objects that represent the results of the batch operation.',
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

export type BatchResponsePublicCampaign = v.InferOutput<typeof BatchResponsePublicCampaignSchema>

export const NextPageSchema = v.pipe(
  v.object({
    after: v.pipe(
      v.string(),
      v.description(
        'A string token that serves as the paging cursor, indicating the position after the last successfully read resource.',
      ),
      v.metadata({ examples: [null] }),
    ),
    link: v.optional(
      v.pipe(
        v.string(),
        v.description('A string URL that provides a link to the next page of results.'),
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

export const PreviousPageSchema = v.pipe(
  v.object({
    before: v.pipe(
      v.string(),
      v.description(
        'A string token used to identify the position before the current page in the paginated results.',
      ),
      v.metadata({ examples: [null] }),
    ),
    link: v.optional(
      v.pipe(
        v.string(),
        v.description('A URL string that provides a link to the previous page of results.'),
        v.metadata({ examples: [null] }),
      ),
    ),
  }),
  v.description(
    'specifies the paging information needed to retrieve the previous set of results in a paginated API response',
  ),
  v.metadata({ examples: [null] }),
)

export type PreviousPage = v.InferOutput<typeof PreviousPageSchema>

export const PagingSchema = v.pipe(
  v.partial(v.object({ next: NextPageSchema, prev: PreviousPageSchema })),
  v.description(
    'Represents the pagination information for navigating through a list of results in the API. It provides details on how to access the previous or next set of results.',
  ),
  v.metadata({ examples: [null] }),
)

export type Paging = v.InferOutput<typeof PagingSchema>

export const PublicCampaignAssetSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.description('The unique identifier for the campaign asset, represented as a string.'),
      v.metadata({ examples: [null] }),
    ),
    metrics: v.optional(
      v.pipe(
        v.record(v.string(), v.pipe(v.number(), v.metadata({ examples: [null] }))),
        v.description(
          'A collection of performance metrics for the campaign asset, represented as a map where each key is a metric name and each value is a number.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    name: v.optional(
      v.pipe(
        v.string(),
        v.description('The name of the campaign asset, represented as a string.'),
        v.metadata({ examples: [null] }),
      ),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type PublicCampaignAsset = v.InferOutput<typeof PublicCampaignAssetSchema>

export const CollectionResponsePublicCampaignAssetSchema = v.pipe(
  v.object({
    paging: v.optional(PagingSchema),
    results: v.pipe(
      v.array(PublicCampaignAssetSchema),
      v.description(
        'An array of PublicCampaignAsset objects, each representing an individual campaign asset.',
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type CollectionResponsePublicCampaignAsset = v.InferOutput<
  typeof CollectionResponsePublicCampaignAssetSchema
>

export const PublicCampaignWithAssetsSchema = v.pipe(
  v.object({
    assets: v.pipe(
      v.record(v.string(), CollectionResponsePublicCampaignAssetSchema),
      v.description(
        'A map of asset types to their respective collections of campaign assets, represented by CollectionResponsePublicCampaignAsset objects.',
      ),
      v.metadata({ examples: [null] }),
    ),
    businessUnits: v.pipe(
      v.array(PublicBusinessUnitSchema),
      v.description(
        'An array of business units associated with the campaign, each represented by a PublicBusinessUnit object.',
      ),
      v.metadata({ examples: [null] }),
    ),
    createdAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date and time when the campaign was created, in ISO 8601 format.'),
      v.metadata({ examples: [null] }),
    ),
    id: v.pipe(
      v.string(),
      v.description('The unique identifier for the campaign, represented as a string.'),
      v.metadata({ examples: [null] }),
    ),
    properties: v.pipe(
      v.record(v.string(), v.pipe(v.string(), v.metadata({ examples: [null] }))),
      v.description(
        'A map of custom property names to their values, where each value is a string.',
      ),
      v.metadata({ examples: [null] }),
    ),
    updatedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date and time when the campaign was last updated, in ISO 8601 format.'),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type PublicCampaignWithAssets = v.InferOutput<typeof PublicCampaignWithAssetsSchema>

export const BatchResponsePublicCampaignWithAssetsSchema = v.pipe(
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
          'A map of link names to associated URIs, providing additional resources or documentation related to the batch operation.',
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
      v.array(PublicCampaignWithAssetsSchema),
      v.description(
        'An array of PublicCampaignWithAssets objects, representing the campaigns involved in the batch operation.',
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

export type BatchResponsePublicCampaignWithAssets = v.InferOutput<
  typeof BatchResponsePublicCampaignWithAssetsSchema
>

export const ErrorDetailSchema = v.pipe(
  v.object({
    code: v.optional(
      v.pipe(
        v.string(),
        v.description('The status code associated with the error detail. This is a string.'),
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
          'Context about the error condition, provided as an object where each key is a context name and the value is an array of strings providing additional information.',
        ),
        v.metadata({ examples: ['{missingScopes=[scope1, scope2]}'] }),
      ),
    ),
    in: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The name of the field or parameter in which the error was found. This is a string.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    message: v.pipe(
      v.string(),
      v.description(
        'A human readable message describing the error along with remediation steps where appropriate. This is a string.',
      ),
      v.metadata({ examples: [null] }),
    ),
    subCategory: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'A specific category that contains more specific detail about the error. This is a string.',
        ),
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
      v.description('A string categorizing the type of error.'),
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
        'An object containing additional context about the error, with keys as context names and values as arrays of strings.',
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
        v.description('A string representing a unique identifier for the error.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    links: v.pipe(
      v.record(v.string(), v.pipe(v.string(), v.metadata({ examples: [null] }))),
      v.description(
        'An object mapping link names to associated URIs that contain documentation or remediation steps related to the error.',
      ),
      v.metadata({ examples: [null] }),
    ),
    message: v.pipe(
      v.string(),
      v.description('A string containing a human-readable message describing the error.'),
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
        v.description('An object providing more specific categorization of the error.'),
        v.metadata({ examples: [null] }),
      ),
    ),
  }),
  v.description('Ye olde error'),
  v.metadata({ examples: [null] }),
)

export type StandardError = v.InferOutput<typeof StandardErrorSchema>

export const BatchResponsePublicCampaignWithAssetsWithErrorsSchema = v.pipe(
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
          'An array of errors that occurred during the batch operation, each described by a standard error object.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    links: v.optional(
      v.pipe(
        v.record(v.string(), v.pipe(v.string(), v.metadata({ examples: [null] }))),
        v.description(
          'A map of link names to associated URIs that provide additional information about the batch operation.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    numErrors: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The number of errors that occurred during the batch operation.'),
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
      v.array(PublicCampaignWithAssetsSchema),
      v.description(
        'An array of campaigns with their associated assets that were processed in the batch operation.',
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

export type BatchResponsePublicCampaignWithAssetsWithErrors = v.InferOutput<
  typeof BatchResponsePublicCampaignWithAssetsWithErrorsSchema
>

export const BatchResponsePublicCampaignWithErrorsSchema = v.pipe(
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
          'An array of standard error objects detailing any errors that occurred during the batch operation.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    links: v.optional(
      v.pipe(
        v.record(v.string(), v.pipe(v.string(), v.metadata({ examples: [null] }))),
        v.description(
          'A map of link names to associated URIs, providing additional information or actions related to the batch operation.',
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
      v.array(PublicCampaignSchema),
      v.description(
        'An array of public campaign objects representing the results of the batch operation.',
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

export type BatchResponsePublicCampaignWithErrors = v.InferOutput<
  typeof BatchResponsePublicCampaignWithErrorsSchema
>

export const ForwardPagingSchema = v.pipe(
  v.partial(v.object({ next: NextPageSchema })),
  v.description(
    'Paging information for forward-only pagination. Contains the next page reference when more results are available; omitted or empty on the last page.',
  ),
  v.metadata({ examples: [null] }),
)

export type ForwardPaging = v.InferOutput<typeof ForwardPagingSchema>

export const ContactReferenceSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.description('The unique identifier for the contact reference, represented as a string.'),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type ContactReference = v.InferOutput<typeof ContactReferenceSchema>

export const CollectionResponseContactReferenceForwardPagingSchema = v.pipe(
  v.object({
    paging: v.optional(ForwardPagingSchema),
    results: v.pipe(
      v.array(ContactReferenceSchema),
      v.description(
        'An array of contact references, each representing a contact associated with the campaign. Each item in the array is a ContactReference object.',
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type CollectionResponseContactReferenceForwardPaging = v.InferOutput<
  typeof CollectionResponseContactReferenceForwardPagingSchema
>

export const CollectionResponsePublicCampaignAssetForwardPagingSchema = v.pipe(
  v.object({
    paging: v.optional(ForwardPagingSchema),
    results: v.pipe(
      v.array(PublicCampaignAssetSchema),
      v.description('An array of PublicCampaignAsset objects, each representing a campaign asset.'),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type CollectionResponsePublicCampaignAssetForwardPaging = v.InferOutput<
  typeof CollectionResponsePublicCampaignAssetForwardPagingSchema
>

export const CollectionResponseStringNoPagingSchema = v.pipe(
  v.object({
    results: v.pipe(
      v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
      v.description(
        'An array of strings representing the collection of results returned by the API. Each item in the array is a string.',
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type CollectionResponseStringNoPaging = v.InferOutput<
  typeof CollectionResponseStringNoPagingSchema
>

export const CollectionResponseWithTotalPublicCampaignSchema = v.pipe(
  v.object({
    paging: v.optional(PagingSchema),
    results: v.pipe(
      v.array(PublicCampaignSchema),
      v.description(
        'An array of PublicCampaign objects, each representing a campaign with its associated details.',
      ),
      v.metadata({ examples: [null] }),
    ),
    total: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('An integer representing the total number of campaigns available.'),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type CollectionResponseWithTotalPublicCampaign = v.InferOutput<
  typeof CollectionResponseWithTotalPublicCampaignSchema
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
          'An object providing context about the error condition, where each key is a string and each value is an array of strings.',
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
        'A unique identifier for the request, formatted as a UUID. This should be included with any error reports or support tickets.',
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
          'A map of link names to associated URIs containing documentation about the error or recommended remediation steps, represented as an object with string values.',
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

export const MetricsCountersSchema = v.pipe(
  v.object({
    influencedContacts: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        'The number of contacts that were influenced by the campaign. This is an integer value.',
      ),
      v.metadata({ examples: [null] }),
    ),
    newContactsFirstTouch: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        'The number of new contacts that had their first interaction with the campaign. This is an integer value.',
      ),
      v.metadata({ examples: [null] }),
    ),
    newContactsLastTouch: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        'The number of new contacts that had their last interaction with the campaign. This is an integer value.',
      ),
      v.metadata({ examples: [null] }),
    ),
    sessions: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        'The number of sessions associated with the campaign. This is an integer value.',
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type MetricsCounters = v.InferOutput<typeof MetricsCountersSchema>

export const PublicBudgetItemSchema = v.pipe(
  v.object({
    amount: v.pipe(
      v.number(),
      v.description('The financial amount allocated to this budget item, represented as a number.'),
      v.metadata({ examples: [null] }),
    ),
    createdAt: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'A Unix timestamp in milliseconds indicating when this budget item was created.',
      ),
      v.metadata({ examples: [null] }),
    ),
    description: v.optional(
      v.pipe(
        v.string(),
        v.description('A description of the budget item, represented as a string.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    id: v.pipe(
      v.string(),
      v.description('The unique identifier for this budget item, represented as a string.'),
      v.metadata({ examples: [null] }),
    ),
    name: v.pipe(
      v.string(),
      v.description('The name of the budget item, represented as a string.'),
      v.metadata({ examples: [null] }),
    ),
    order: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        'An integer representing the order or sequence of this budget item within the campaign.',
      ),
      v.metadata({ examples: [null] }),
    ),
    updatedAt: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'A Unix timestamp in milliseconds indicating when this budget item was last updated.',
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type PublicBudgetItem = v.InferOutput<typeof PublicBudgetItemSchema>

export const PublicBudgetItemInputSchema = v.pipe(
  v.object({
    amount: v.pipe(
      v.number(),
      v.description('The monetary value of the budget item, represented as a number.'),
      v.metadata({ examples: [null] }),
    ),
    description: v.optional(
      v.pipe(
        v.string(),
        v.description('A string providing additional details about the budget item.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    name: v.pipe(
      v.string(),
      v.description('The name of the budget item. It is a string that identifies the budget item.'),
      v.metadata({ examples: [null] }),
    ),
    order: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('An integer indicating the order or sequence of the budget item.'),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type PublicBudgetItemInput = v.InferOutput<typeof PublicBudgetItemInputSchema>

export const PublicSpendItemSchema = v.pipe(
  v.object({
    amount: v.pipe(
      v.number(),
      v.description(
        'The financial amount associated with the spend item, represented as a number.',
      ),
      v.metadata({ examples: [null] }),
    ),
    createdAt: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('A Unix timestamp in milliseconds indicating when the spend item was created.'),
      v.metadata({ examples: [null] }),
    ),
    description: v.optional(
      v.pipe(
        v.string(),
        v.description('A string providing additional details about the spend item.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    id: v.pipe(
      v.string(),
      v.description('The unique identifier for the spend item, represented as a string.'),
      v.metadata({ examples: [null] }),
    ),
    name: v.pipe(
      v.string(),
      v.description('The name of the spend item, represented as a string.'),
      v.metadata({ examples: [null] }),
    ),
    order: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('An integer indicating the order or sequence of the spend item.'),
      v.metadata({ examples: [null] }),
    ),
    updatedAt: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'A Unix timestamp in milliseconds indicating when the spend item was last updated.',
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type PublicSpendItem = v.InferOutput<typeof PublicSpendItemSchema>

export const PublicBudgetTotalsSchema = v.pipe(
  v.object({
    budgetItems: v.pipe(
      v.array(PublicBudgetItemSchema),
      v.description(
        'An array of budget items associated with the campaign, each represented by a PublicBudgetItem object.',
      ),
      v.metadata({ examples: [null] }),
    ),
    budgetTotal: v.optional(
      v.pipe(
        v.number(),
        v.description(
          'The total amount of the budget allocated for the campaign, expressed as a number.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    currencyCode: v.pipe(
      v.picklist([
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
      ]),
      v.description(
        "The currency code used for the budget and spending amounts, represented as a string. Valid values include standard currency codes such as 'USD', 'EUR', 'JPY', etc.",
      ),
      v.metadata({ examples: [null] }),
    ),
    remainingBudget: v.optional(
      v.pipe(
        v.number(),
        v.description(
          'The remaining budget available for the campaign, calculated as the difference between the budgetTotal and spendTotal, expressed as a number.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    spendItems: v.pipe(
      v.array(PublicSpendItemSchema),
      v.description(
        'An array of spend items associated with the campaign, each represented by a PublicSpendItem object.',
      ),
      v.metadata({ examples: [null] }),
    ),
    spendTotal: v.optional(
      v.pipe(
        v.number(),
        v.description('The total amount spent in the campaign, expressed as a number.'),
        v.metadata({ examples: [null] }),
      ),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type PublicBudgetTotals = v.InferOutput<typeof PublicBudgetTotalsSchema>

export const PublicCampaignCloneInputSchema = v.pipe(
  v.object({
    assetsToClone: v.pipe(
      v.record(
        v.string(),
        v.pipe(
          v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
          v.metadata({ examples: [null] }),
        ),
      ),
      v.description(
        'A map of asset types to be cloned, where each key is an asset type and the value is an array of asset identifiers. It is an object.',
      ),
      v.metadata({ examples: [null] }),
    ),
    audience: v.optional(
      v.pipe(
        v.string(),
        v.description('The target audience for the cloned campaign. It is a string.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    currencyCode: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "The currency code for the cloned campaign's budget. It is a string. This value is optional.",
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    endDate: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The end date for the cloned campaign. It is a string in ISO 8601 format (YYYY-MM-DD).  If omitted, this will match the start date of the source campaign.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    name: v.pipe(
      v.string(),
      v.description(
        'The name for the new cloned campaign. It is a string. The name needs to be unique compared to other campaigns in the portal.',
      ),
      v.metadata({ examples: [null] }),
    ),
    notes: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Additional notes or comments about the cloned campaign. It is a string. This value is optional.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    shouldCloneDraftNodes: v.pipe(
      v.boolean(),
      v.description(
        'A boolean indicating whether draft nodes should be cloned. By default this is true.',
      ),
      v.metadata({ examples: [null] }),
    ),
    shouldCloneEdges: v.pipe(
      v.boolean(),
      v.description(
        'A boolean indicating whether edges should be cloned. By default this is true.',
      ),
      v.metadata({ examples: [null] }),
    ),
    shouldCloneStickyNotes: v.pipe(
      v.boolean(),
      v.description(
        'A boolean indicating whether sticky notes should be cloned. By default this is true.',
      ),
      v.metadata({ examples: [null] }),
    ),
    shouldCloneTasks: v.pipe(
      v.boolean(),
      v.description(
        'A boolean indicating whether tasks should be cloned. By default this is true.',
      ),
      v.metadata({ examples: [null] }),
    ),
    shouldCloneTrackingUrls: v.pipe(
      v.boolean(),
      v.description(
        'A boolean indicating whether tracking URLs should be cloned. By default this is true.',
      ),
      v.metadata({ examples: [null] }),
    ),
    sourceCampaignGuid: v.pipe(
      v.string(),
      v.description('The unique identifier of the campaign to be cloned. It is a string.'),
      v.metadata({ examples: [null] }),
    ),
    startDate: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The start date for the cloned campaign. It is a string in ISO 8601 format (YYYY-MM-DD). If omitted, this will match the start date of the source campaign.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type PublicCampaignCloneInput = v.InferOutput<typeof PublicCampaignCloneInputSchema>

export const PublicCampaignCloneResponseSchema = v.pipe(
  v.object({
    campaignGuid: v.pipe(
      v.string(),
      v.description('The unique identifier for the newly cloned campaign.'),
      v.metadata({ examples: [null] }),
    ),
    status: v.pipe(
      v.picklist(['COMPLETE', 'FAILED', 'PARTIAL_FAILURE', 'PENDING']),
      v.description(
        "The status of the cloning operation. Valid values include 'PENDING', 'COMPLETE', 'FAILED', and 'PARTIAL_FAILURE'.",
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type PublicCampaignCloneResponse = v.InferOutput<typeof PublicCampaignCloneResponseSchema>

export const PublicSpendItemInputSchema = v.pipe(
  v.object({
    amount: v.pipe(
      v.number(),
      v.description('The monetary value of the spend item, represented as a number.'),
      v.metadata({ examples: [null] }),
    ),
    description: v.optional(
      v.pipe(
        v.string(),
        v.description('A string providing additional details or context about the spend item.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    name: v.pipe(
      v.string(),
      v.description('The name of the spend item, represented as a string.'),
      v.metadata({ examples: [null] }),
    ),
    order: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('An integer indicating the order or sequence of the spend item within a list.'),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type PublicSpendItemInput = v.InferOutput<typeof PublicSpendItemInputSchema>

export const RevenueAttributionAggregateSchema = v.pipe(
  v.partial(
    v.object({
      contactsNumber: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'An integer representing the number of contacts associated with the campaign.',
        ),
        v.metadata({ examples: [null] }),
      ),
      currencyCode: v.pipe(
        v.picklist([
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
        ]),
        v.description(
          "A string representing the currency code for the financial amounts, following ISO 4217 standards. Valid values include currency codes like 'USD', 'EUR', 'JPY', etc.",
        ),
        v.metadata({ examples: [null] }),
      ),
      dealAmount: v.pipe(
        v.number(),
        v.description(
          'A number representing the total amount from deals associated with the campaign.',
        ),
        v.metadata({ examples: [null] }),
      ),
      dealsNumber: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('An integer indicating the number of deals associated with the campaign.'),
        v.metadata({ examples: [null] }),
      ),
      revenueAmount: v.pipe(
        v.number(),
        v.description('A number indicating the total revenue amount attributed to the campaign.'),
        v.metadata({ examples: [null] }),
      ),
    }),
  ),
  v.metadata({ examples: [null] }),
)

export type RevenueAttributionAggregate = v.InferOutput<typeof RevenueAttributionAggregateSchema>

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
  query: v.partial(
    v.object({
      after: v.pipe(v.string(), v.metadata({ examples: [null] })),
      limit: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.metadata({ examples: [null] }),
      ),
      name: v.pipe(v.string(), v.metadata({ examples: [null] })),
      properties: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        ),
        v.metadata({ examples: [null] }),
      ),
      sort: v.pipe(v.string(), v.metadata({ examples: [null] })),
    }),
  ),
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
  response: v.union([
    BatchResponsePublicCampaignSchema,
    BatchResponsePublicCampaignWithErrorsSchema,
  ]),
})

export const postMarketingCampaigns202609BatchReadHandler = defineHandler({
  query: v.partial(
    v.object({
      endDate: v.pipe(v.string(), v.metadata({ examples: [null] })),
      properties: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        ),
        v.metadata({ examples: [null] }),
      ),
      startDate: v.pipe(v.string(), v.metadata({ examples: [null] })),
    }),
  ),
  json: BatchInputPublicCampaignReadInputSchema,
  response: v.union([
    BatchResponsePublicCampaignWithAssetsSchema,
    BatchResponsePublicCampaignWithAssetsWithErrorsSchema,
  ]),
})

export const postMarketingCampaigns202609BatchUpdateHandler = defineHandler({
  json: BatchInputPublicCampaignBatchUpdateItemSchema,
  response: v.union([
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
  param: v.object({ campaignGuid: v.pipe(v.string(), v.metadata({ examples: [null] })) }),
  response: PublicCampaignCloneResponseSchema,
})

export const getMarketingCampaigns202609CampaignGuidHandler = defineHandler({
  param: v.object({ campaignGuid: v.pipe(v.string(), v.metadata({ examples: [null] })) }),
  query: v.partial(
    v.object({
      endDate: v.pipe(v.string(), v.metadata({ examples: [null] })),
      properties: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        ),
        v.metadata({ examples: [null] }),
      ),
      startDate: v.pipe(v.string(), v.metadata({ examples: [null] })),
    }),
  ),
  response: PublicCampaignWithAssetsSchema,
})

export const deleteMarketingCampaigns202609CampaignGuidHandler = defineHandler({
  param: v.object({ campaignGuid: v.pipe(v.string(), v.metadata({ examples: [null] })) }),
})

export const patchMarketingCampaigns202609CampaignGuidHandler = defineHandler({
  param: v.object({ campaignGuid: v.pipe(v.string(), v.metadata({ examples: [null] })) }),
  json: PublicCampaignInputSchema,
  response: PublicCampaignSchema,
})

export const getMarketingCampaigns202609CampaignGuidAssetsAssetTypeHandler = defineHandler({
  param: v.object({
    assetType: v.pipe(v.string(), v.metadata({ examples: [null] })),
    campaignGuid: v.pipe(v.string(), v.metadata({ examples: [null] })),
  }),
  query: v.partial(
    v.object({
      after: v.pipe(v.string(), v.metadata({ examples: [null] })),
      endDate: v.pipe(v.string(), v.metadata({ examples: [null] })),
      limit: v.pipe(v.string(), v.metadata({ examples: [null] })),
      startDate: v.pipe(v.string(), v.metadata({ examples: [null] })),
    }),
  ),
  response: CollectionResponsePublicCampaignAssetForwardPagingSchema,
})

export const putMarketingCampaigns202609CampaignGuidAssetsAssetTypeAssetIdHandler = defineHandler({
  param: v.object({
    assetId: v.pipe(v.string(), v.metadata({ examples: [null] })),
    assetType: v.pipe(v.string(), v.metadata({ examples: [null] })),
    campaignGuid: v.pipe(v.string(), v.metadata({ examples: [null] })),
  }),
})

export const deleteMarketingCampaigns202609CampaignGuidAssetsAssetTypeAssetIdHandler =
  defineHandler({
    param: v.object({
      assetId: v.pipe(v.string(), v.metadata({ examples: [null] })),
      assetType: v.pipe(v.string(), v.metadata({ examples: [null] })),
      campaignGuid: v.pipe(v.string(), v.metadata({ examples: [null] })),
    }),
  })

export const postMarketingCampaigns202609CampaignGuidBudgetHandler = defineHandler({
  param: v.object({ campaignGuid: v.pipe(v.string(), v.metadata({ examples: [null] })) }),
  json: PublicBudgetItemInputSchema,
  response: PublicBudgetItemSchema,
})

export const getMarketingCampaigns202609CampaignGuidBudgetTotalsHandler = defineHandler({
  param: v.object({ campaignGuid: v.pipe(v.string(), v.metadata({ examples: [null] })) }),
  response: PublicBudgetTotalsSchema,
})

export const getMarketingCampaigns202609CampaignGuidBudgetBudgetIdHandler = defineHandler({
  param: v.object({
    budgetId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [null] }),
    ),
    campaignGuid: v.pipe(v.string(), v.metadata({ examples: [null] })),
  }),
  response: PublicBudgetItemSchema,
})

export const putMarketingCampaigns202609CampaignGuidBudgetBudgetIdHandler = defineHandler({
  param: v.object({
    budgetId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [null] }),
    ),
    campaignGuid: v.pipe(v.string(), v.metadata({ examples: [null] })),
  }),
  json: PublicBudgetItemInputSchema,
  response: PublicBudgetItemSchema,
})

export const deleteMarketingCampaigns202609CampaignGuidBudgetBudgetIdHandler = defineHandler({
  param: v.object({
    budgetId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [null] }),
    ),
    campaignGuid: v.pipe(v.string(), v.metadata({ examples: [null] })),
  }),
})

export const getMarketingCampaigns202609CampaignGuidReportsContactsContactTypeHandler =
  defineHandler({
    param: v.object({
      campaignGuid: v.pipe(v.string(), v.metadata({ examples: [null] })),
      contactType: v.pipe(v.string(), v.metadata({ examples: [null] })),
    }),
    query: v.partial(
      v.object({
        after: v.pipe(v.string(), v.metadata({ examples: [null] })),
        endDate: v.pipe(v.string(), v.metadata({ examples: [null] })),
        limit: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          v.metadata({ examples: [null] }),
        ),
        startDate: v.pipe(v.string(), v.metadata({ examples: [null] })),
      }),
    ),
    response: CollectionResponseContactReferenceForwardPagingSchema,
  })

export const getMarketingCampaigns202609CampaignGuidReportsMetricsHandler = defineHandler({
  param: v.object({ campaignGuid: v.pipe(v.string(), v.metadata({ examples: [null] })) }),
  query: v.partial(
    v.object({
      endDate: v.pipe(v.string(), v.metadata({ examples: [null] })),
      startDate: v.pipe(v.string(), v.metadata({ examples: [null] })),
    }),
  ),
  response: MetricsCountersSchema,
})

export const getMarketingCampaigns202609CampaignGuidReportsRevenueHandler = defineHandler({
  param: v.object({ campaignGuid: v.pipe(v.string(), v.metadata({ examples: [null] })) }),
  query: v.partial(
    v.object({
      attributionModel: v.pipe(v.string(), v.metadata({ examples: [null] })),
      endDate: v.pipe(v.string(), v.metadata({ examples: [null] })),
      startDate: v.pipe(v.string(), v.metadata({ examples: [null] })),
    }),
  ),
  response: RevenueAttributionAggregateSchema,
})

export const postMarketingCampaigns202609CampaignGuidSpendHandler = defineHandler({
  param: v.object({ campaignGuid: v.pipe(v.string(), v.metadata({ examples: [null] })) }),
  json: PublicSpendItemInputSchema,
  response: PublicSpendItemSchema,
})

export const getMarketingCampaigns202609CampaignGuidSpendSpendIdHandler = defineHandler({
  param: v.object({
    campaignGuid: v.pipe(v.string(), v.metadata({ examples: [null] })),
    spendId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  response: PublicSpendItemSchema,
})

export const putMarketingCampaigns202609CampaignGuidSpendSpendIdHandler = defineHandler({
  param: v.object({
    campaignGuid: v.pipe(v.string(), v.metadata({ examples: [null] })),
    spendId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  json: PublicSpendItemInputSchema,
  response: PublicSpendItemSchema,
})

export const deleteMarketingCampaigns202609CampaignGuidSpendSpendIdHandler = defineHandler({
  param: v.object({
    campaignGuid: v.pipe(v.string(), v.metadata({ examples: [null] })),
    spendId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
})
