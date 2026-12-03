import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const PublicCampaignBatchUpdateItemSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'The unique identifier for the campaign to be updated. It is a string.',
    jsonSchemaExamples: [null],
  }),
  properties: Schema.Record(
    Schema.String,
    Schema.String.annotate({ jsonSchemaExamples: [null] }),
  ).annotate({
    description:
      'An object containing key-value pairs of the campaign properties to be updated. Each key is a property name, and each value is the new value for that property, represented as a string.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type PublicCampaignBatchUpdateItem = Schema.Schema.Type<
  typeof PublicCampaignBatchUpdateItemSchema
>

export const BatchInputPublicCampaignBatchUpdateItemSchema = Schema.Struct({
  inputs: Schema.Array(PublicCampaignBatchUpdateItemSchema).annotate({
    description:
      'An array of PublicCampaignBatchUpdateItem objects, each containing the details required to update a specific campaign.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type BatchInputPublicCampaignBatchUpdateItem = Schema.Schema.Type<
  typeof BatchInputPublicCampaignBatchUpdateItemSchema
>

export const PublicCampaignDeleteInputSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'The unique identifier of the campaign to be deleted. It is a string.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type PublicCampaignDeleteInput = Schema.Schema.Type<typeof PublicCampaignDeleteInputSchema>

export const BatchInputPublicCampaignDeleteInputSchema = Schema.Struct({
  inputs: Schema.Array(PublicCampaignDeleteInputSchema).annotate({
    description:
      "An array of PublicCampaignDeleteInput objects, each representing a campaign to be deleted. Each object must include the campaign's unique identifier.",
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type BatchInputPublicCampaignDeleteInput = Schema.Schema.Type<
  typeof BatchInputPublicCampaignDeleteInputSchema
>

export const PublicCampaignInputSchema = Schema.Struct({
  properties: Schema.Record(
    Schema.String,
    Schema.String.annotate({ jsonSchemaExamples: [null] }),
  ).annotate({
    description:
      "An object containing key-value pairs where each key is a property name and each value is a string representing the property's value. This object holds the various attributes of the campaign.",
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type PublicCampaignInput = Schema.Schema.Type<typeof PublicCampaignInputSchema>

export const BatchInputPublicCampaignInputSchema = Schema.Struct({
  inputs: Schema.Array(PublicCampaignInputSchema).annotate({
    description:
      'An array of PublicCampaignInput objects, each representing the properties of a campaign to be created. This is a required field.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type BatchInputPublicCampaignInput = Schema.Schema.Type<
  typeof BatchInputPublicCampaignInputSchema
>

export const PublicCampaignReadInputSchema = Schema.Struct({
  id: Schema.String.annotate({
    description:
      'The unique identifier for the campaign. It is a string and is required to retrieve the campaign details.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type PublicCampaignReadInput = Schema.Schema.Type<typeof PublicCampaignReadInputSchema>

export const BatchInputPublicCampaignReadInputSchema = Schema.Struct({
  inputs: Schema.Array(PublicCampaignReadInputSchema).annotate({
    description:
      'An array of PublicCampaignReadInput objects, each containing the ID of a campaign to be read. This property is required.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type BatchInputPublicCampaignReadInput = Schema.Schema.Type<
  typeof BatchInputPublicCampaignReadInputSchema
>

export const PublicBusinessUnitSchema = Schema.Struct({
  id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description: 'The unique identifier for the business unit, represented as a 64-bit integer.',
      jsonSchemaExamples: [null],
    }),
}).annotate({ jsonSchemaExamples: [null] })

export type PublicBusinessUnit = Schema.Schema.Type<typeof PublicBusinessUnitSchema>

export const PublicCampaignSchema = Schema.Struct({
  businessUnits: Schema.Array(PublicBusinessUnitSchema).annotate({
    description:
      'An array of business units associated with the campaign, where each business unit is represented by its unique identifier.',
    jsonSchemaExamples: [null],
  }),
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The date and time when the campaign was created, in ISO 8601 format.',
    jsonSchemaExamples: [null],
  }),
  id: Schema.String.annotate({
    description: 'The unique identifier for the campaign.',
    jsonSchemaExamples: [null],
  }),
  properties: Schema.Record(
    Schema.String,
    Schema.String.annotate({ jsonSchemaExamples: [null] }),
  ).annotate({
    description:
      'A map of custom property names to their values, representing specific attributes of the campaign.',
    jsonSchemaExamples: [null],
  }),
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The date and time when the campaign was last updated, in ISO 8601 format.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type PublicCampaign = Schema.Schema.Type<typeof PublicCampaignSchema>

export const BatchResponsePublicCampaignSchema = Schema.Struct({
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
        'A map of link names to associated URIs that provide additional information related to the batch operation.',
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
  results: Schema.Array(PublicCampaignSchema).annotate({
    description:
      'An array of public campaign objects that represent the results of the batch operation.',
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

export type BatchResponsePublicCampaign = Schema.Schema.Type<
  typeof BatchResponsePublicCampaignSchema
>

export const NextPageSchema = Schema.Struct({
  after: Schema.String.annotate({
    description:
      'A string token that serves as the paging cursor, indicating the position after the last successfully read resource.',
    jsonSchemaExamples: [null],
  }),
  link: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string URL that provides a link to the next page of results.',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({
  description:
    'Specifies the paging information needed to retrieve the next set of results in a paginated API response',
  jsonSchemaExamples: [null],
})

export type NextPage = Schema.Schema.Type<typeof NextPageSchema>

export const PreviousPageSchema = Schema.Struct({
  before: Schema.String.annotate({
    description:
      'A string token used to identify the position before the current page in the paginated results.',
    jsonSchemaExamples: [null],
  }),
  link: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A URL string that provides a link to the previous page of results.',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({
  description:
    'specifies the paging information needed to retrieve the previous set of results in a paginated API response',
  jsonSchemaExamples: [null],
})

export type PreviousPage = Schema.Schema.Type<typeof PreviousPageSchema>

export const PagingSchema = Schema.Struct({
  next: Schema.optionalKey(NextPageSchema),
  prev: Schema.optionalKey(PreviousPageSchema),
}).annotate({
  description:
    'Represents the pagination information for navigating through a list of results in the API. It provides details on how to access the previous or next set of results.',
  jsonSchemaExamples: [null],
})

export type Paging = Schema.Schema.Type<typeof PagingSchema>

export const PublicCampaignAssetSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'The unique identifier for the campaign asset, represented as a string.',
    jsonSchemaExamples: [null],
  }),
  metrics: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Number.annotate({ jsonSchemaExamples: [null] })).annotate({
      description:
        'A collection of performance metrics for the campaign asset, represented as a map where each key is a metric name and each value is a number.',
      jsonSchemaExamples: [null],
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the campaign asset, represented as a string.',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({ jsonSchemaExamples: [null] })

export type PublicCampaignAsset = Schema.Schema.Type<typeof PublicCampaignAssetSchema>

export const CollectionResponsePublicCampaignAssetSchema = Schema.Struct({
  paging: Schema.optionalKey(PagingSchema),
  results: Schema.Array(PublicCampaignAssetSchema).annotate({
    description:
      'An array of PublicCampaignAsset objects, each representing an individual campaign asset.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type CollectionResponsePublicCampaignAsset = Schema.Schema.Type<
  typeof CollectionResponsePublicCampaignAssetSchema
>

export const PublicCampaignWithAssetsSchema = Schema.Struct({
  assets: Schema.Record(Schema.String, CollectionResponsePublicCampaignAssetSchema).annotate({
    description:
      'A map of asset types to their respective collections of campaign assets, represented by CollectionResponsePublicCampaignAsset objects.',
    jsonSchemaExamples: [null],
  }),
  businessUnits: Schema.Array(PublicBusinessUnitSchema).annotate({
    description:
      'An array of business units associated with the campaign, each represented by a PublicBusinessUnit object.',
    jsonSchemaExamples: [null],
  }),
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The date and time when the campaign was created, in ISO 8601 format.',
    jsonSchemaExamples: [null],
  }),
  id: Schema.String.annotate({
    description: 'The unique identifier for the campaign, represented as a string.',
    jsonSchemaExamples: [null],
  }),
  properties: Schema.Record(
    Schema.String,
    Schema.String.annotate({ jsonSchemaExamples: [null] }),
  ).annotate({
    description: 'A map of custom property names to their values, where each value is a string.',
    jsonSchemaExamples: [null],
  }),
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The date and time when the campaign was last updated, in ISO 8601 format.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type PublicCampaignWithAssets = Schema.Schema.Type<typeof PublicCampaignWithAssetsSchema>

export const BatchResponsePublicCampaignWithAssetsSchema = Schema.Struct({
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
        'A map of link names to associated URIs, providing additional resources or documentation related to the batch operation.',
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
  results: Schema.Array(PublicCampaignWithAssetsSchema).annotate({
    description:
      'An array of PublicCampaignWithAssets objects, representing the campaigns involved in the batch operation.',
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

export type BatchResponsePublicCampaignWithAssets = Schema.Schema.Type<
  typeof BatchResponsePublicCampaignWithAssetsSchema
>

export const ErrorDetailSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The status code associated with the error detail. This is a string.',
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
        'Context about the error condition, provided as an object where each key is a context name and the value is an array of strings providing additional information.',
      jsonSchemaExamples: ['{missingScopes=[scope1, scope2]}'],
    }),
  ),
  in: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the field or parameter in which the error was found. This is a string.',
      jsonSchemaExamples: [null],
    }),
  ),
  message: Schema.String.annotate({
    description:
      'A human readable message describing the error along with remediation steps where appropriate. This is a string.',
    jsonSchemaExamples: [null],
  }),
  subCategory: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A specific category that contains more specific detail about the error. This is a string.',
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
    description: 'A string categorizing the type of error.',
    jsonSchemaExamples: [null],
  }),
  context: Schema.Record(
    Schema.String,
    Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
      jsonSchemaExamples: [null],
    }),
  ).annotate({
    description:
      'An object containing additional context about the error, with keys as context names and values as arrays of strings.',
    jsonSchemaExamples: [null],
  }),
  errors: Schema.Array(ErrorDetailSchema).annotate({
    description: 'An array of ErrorDetail objects providing further information about the error.',
    jsonSchemaExamples: [null],
  }),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string representing a unique identifier for the error.',
      jsonSchemaExamples: [null],
    }),
  ),
  links: Schema.Record(
    Schema.String,
    Schema.String.annotate({ jsonSchemaExamples: [null] }),
  ).annotate({
    description:
      'An object mapping link names to associated URIs that contain documentation or remediation steps related to the error.',
    jsonSchemaExamples: [null],
  }),
  message: Schema.String.annotate({
    description: 'A string containing a human-readable message describing the error.',
    jsonSchemaExamples: [null],
  }),
  status: Schema.String.annotate({
    description: 'A string indicating the status of the error.',
    jsonSchemaExamples: [null],
  }),
  subCategory: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: 'An object providing more specific categorization of the error.',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({ description: 'Ye olde error', jsonSchemaExamples: [null] })

export type StandardError = Schema.Schema.Type<typeof StandardErrorSchema>

export const BatchResponsePublicCampaignWithAssetsWithErrorsSchema = Schema.Struct({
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
        'An array of errors that occurred during the batch operation, each described by a standard error object.',
      jsonSchemaExamples: [null],
    }),
  ),
  links: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
      description:
        'A map of link names to associated URIs that provide additional information about the batch operation.',
      jsonSchemaExamples: [null],
    }),
  ),
  numErrors: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The number of errors that occurred during the batch operation.',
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
  results: Schema.Array(PublicCampaignWithAssetsSchema).annotate({
    description:
      'An array of campaigns with their associated assets that were processed in the batch operation.',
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

export type BatchResponsePublicCampaignWithAssetsWithErrors = Schema.Schema.Type<
  typeof BatchResponsePublicCampaignWithAssetsWithErrorsSchema
>

export const BatchResponsePublicCampaignWithErrorsSchema = Schema.Struct({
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
        'An array of standard error objects detailing any errors that occurred during the batch operation.',
      jsonSchemaExamples: [null],
    }),
  ),
  links: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
      description:
        'A map of link names to associated URIs, providing additional information or actions related to the batch operation.',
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
  results: Schema.Array(PublicCampaignSchema).annotate({
    description:
      'An array of public campaign objects representing the results of the batch operation.',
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

export type BatchResponsePublicCampaignWithErrors = Schema.Schema.Type<
  typeof BatchResponsePublicCampaignWithErrorsSchema
>

export const ForwardPagingSchema = Schema.Struct({
  next: Schema.optionalKey(NextPageSchema),
}).annotate({
  description:
    'Paging information for forward-only pagination. Contains the next page reference when more results are available; omitted or empty on the last page.',
  jsonSchemaExamples: [null],
})

export type ForwardPaging = Schema.Schema.Type<typeof ForwardPagingSchema>

export const ContactReferenceSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'The unique identifier for the contact reference, represented as a string.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type ContactReference = Schema.Schema.Type<typeof ContactReferenceSchema>

export const CollectionResponseContactReferenceForwardPagingSchema = Schema.Struct({
  paging: Schema.optionalKey(ForwardPagingSchema),
  results: Schema.Array(ContactReferenceSchema).annotate({
    description:
      'An array of contact references, each representing a contact associated with the campaign. Each item in the array is a ContactReference object.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type CollectionResponseContactReferenceForwardPaging = Schema.Schema.Type<
  typeof CollectionResponseContactReferenceForwardPagingSchema
>

export const CollectionResponsePublicCampaignAssetForwardPagingSchema = Schema.Struct({
  paging: Schema.optionalKey(ForwardPagingSchema),
  results: Schema.Array(PublicCampaignAssetSchema).annotate({
    description: 'An array of PublicCampaignAsset objects, each representing a campaign asset.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type CollectionResponsePublicCampaignAssetForwardPaging = Schema.Schema.Type<
  typeof CollectionResponsePublicCampaignAssetForwardPagingSchema
>

export const CollectionResponseStringNoPagingSchema = Schema.Struct({
  results: Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
    description:
      'An array of strings representing the collection of results returned by the API. Each item in the array is a string.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type CollectionResponseStringNoPaging = Schema.Schema.Type<
  typeof CollectionResponseStringNoPagingSchema
>

export const CollectionResponseWithTotalPublicCampaignSchema = Schema.Struct({
  paging: Schema.optionalKey(PagingSchema),
  results: Schema.Array(PublicCampaignSchema).annotate({
    description:
      'An array of PublicCampaign objects, each representing a campaign with its associated details.',
    jsonSchemaExamples: [null],
  }),
  total: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'An integer representing the total number of campaigns available.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type CollectionResponseWithTotalPublicCampaign = Schema.Schema.Type<
  typeof CollectionResponseWithTotalPublicCampaignSchema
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
        'An object providing context about the error condition, where each key is a string and each value is an array of strings.',
      jsonSchemaExamples: ['{invalidPropertyName=[propertyValue], missingScopes=[scope1, scope2]}'],
    }),
  ),
  correlationId: Schema.String.check(Schema.isUUID()).annotate({
    description:
      'A unique identifier for the request, formatted as a UUID. This should be included with any error reports or support tickets.',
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
        'A map of link names to associated URIs containing documentation about the error or recommended remediation steps, represented as an object with string values.',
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

export const MetricsCountersSchema = Schema.Struct({
  influencedContacts: Schema.Number.check(Schema.isInt32()).annotate({
    description:
      'The number of contacts that were influenced by the campaign. This is an integer value.',
    jsonSchemaExamples: [null],
  }),
  newContactsFirstTouch: Schema.Number.check(Schema.isInt32()).annotate({
    description:
      'The number of new contacts that had their first interaction with the campaign. This is an integer value.',
    jsonSchemaExamples: [null],
  }),
  newContactsLastTouch: Schema.Number.check(Schema.isInt32()).annotate({
    description:
      'The number of new contacts that had their last interaction with the campaign. This is an integer value.',
    jsonSchemaExamples: [null],
  }),
  sessions: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'The number of sessions associated with the campaign. This is an integer value.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type MetricsCounters = Schema.Schema.Type<typeof MetricsCountersSchema>

export const PublicBudgetItemSchema = Schema.Struct({
  amount: Schema.Number.annotate({
    description: 'The financial amount allocated to this budget item, represented as a number.',
    jsonSchemaExamples: [null],
  }),
  createdAt: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description: 'A Unix timestamp in milliseconds indicating when this budget item was created.',
      jsonSchemaExamples: [null],
    }),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A description of the budget item, represented as a string.',
      jsonSchemaExamples: [null],
    }),
  ),
  id: Schema.String.annotate({
    description: 'The unique identifier for this budget item, represented as a string.',
    jsonSchemaExamples: [null],
  }),
  name: Schema.String.annotate({
    description: 'The name of the budget item, represented as a string.',
    jsonSchemaExamples: [null],
  }),
  order: Schema.Number.check(Schema.isInt32()).annotate({
    description:
      'An integer representing the order or sequence of this budget item within the campaign.',
    jsonSchemaExamples: [null],
  }),
  updatedAt: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description:
        'A Unix timestamp in milliseconds indicating when this budget item was last updated.',
      jsonSchemaExamples: [null],
    }),
}).annotate({ jsonSchemaExamples: [null] })

export type PublicBudgetItem = Schema.Schema.Type<typeof PublicBudgetItemSchema>

export const PublicBudgetItemInputSchema = Schema.Struct({
  amount: Schema.Number.annotate({
    description: 'The monetary value of the budget item, represented as a number.',
    jsonSchemaExamples: [null],
  }),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string providing additional details about the budget item.',
      jsonSchemaExamples: [null],
    }),
  ),
  name: Schema.String.annotate({
    description: 'The name of the budget item. It is a string that identifies the budget item.',
    jsonSchemaExamples: [null],
  }),
  order: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'An integer indicating the order or sequence of the budget item.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type PublicBudgetItemInput = Schema.Schema.Type<typeof PublicBudgetItemInputSchema>

export const PublicSpendItemSchema = Schema.Struct({
  amount: Schema.Number.annotate({
    description: 'The financial amount associated with the spend item, represented as a number.',
    jsonSchemaExamples: [null],
  }),
  createdAt: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description: 'A Unix timestamp in milliseconds indicating when the spend item was created.',
      jsonSchemaExamples: [null],
    }),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string providing additional details about the spend item.',
      jsonSchemaExamples: [null],
    }),
  ),
  id: Schema.String.annotate({
    description: 'The unique identifier for the spend item, represented as a string.',
    jsonSchemaExamples: [null],
  }),
  name: Schema.String.annotate({
    description: 'The name of the spend item, represented as a string.',
    jsonSchemaExamples: [null],
  }),
  order: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'An integer indicating the order or sequence of the spend item.',
    jsonSchemaExamples: [null],
  }),
  updatedAt: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description:
        'A Unix timestamp in milliseconds indicating when the spend item was last updated.',
      jsonSchemaExamples: [null],
    }),
}).annotate({ jsonSchemaExamples: [null] })

export type PublicSpendItem = Schema.Schema.Type<typeof PublicSpendItemSchema>

export const PublicBudgetTotalsSchema = Schema.Struct({
  budgetItems: Schema.Array(PublicBudgetItemSchema).annotate({
    description:
      'An array of budget items associated with the campaign, each represented by a PublicBudgetItem object.',
    jsonSchemaExamples: [null],
  }),
  budgetTotal: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The total amount of the budget allocated for the campaign, expressed as a number.',
      jsonSchemaExamples: [null],
    }),
  ),
  currencyCode: Schema.Literals([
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
  ]).annotate({
    description:
      "The currency code used for the budget and spending amounts, represented as a string. Valid values include standard currency codes such as 'USD', 'EUR', 'JPY', etc.",
    jsonSchemaExamples: [null],
  }),
  remainingBudget: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The remaining budget available for the campaign, calculated as the difference between the budgetTotal and spendTotal, expressed as a number.',
      jsonSchemaExamples: [null],
    }),
  ),
  spendItems: Schema.Array(PublicSpendItemSchema).annotate({
    description:
      'An array of spend items associated with the campaign, each represented by a PublicSpendItem object.',
    jsonSchemaExamples: [null],
  }),
  spendTotal: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The total amount spent in the campaign, expressed as a number.',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({ jsonSchemaExamples: [null] })

export type PublicBudgetTotals = Schema.Schema.Type<typeof PublicBudgetTotalsSchema>

export const PublicCampaignCloneInputSchema = Schema.Struct({
  assetsToClone: Schema.Record(
    Schema.String,
    Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
      jsonSchemaExamples: [null],
    }),
  ).annotate({
    description:
      'A map of asset types to be cloned, where each key is an asset type and the value is an array of asset identifiers. It is an object.',
    jsonSchemaExamples: [null],
  }),
  audience: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The target audience for the cloned campaign. It is a string.',
      jsonSchemaExamples: [null],
    }),
  ),
  currencyCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The currency code for the cloned campaign's budget. It is a string. This value is optional.",
      jsonSchemaExamples: [null],
    }),
  ),
  endDate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The end date for the cloned campaign. It is a string in ISO 8601 format (YYYY-MM-DD).  If omitted, this will match the start date of the source campaign.',
      jsonSchemaExamples: [null],
    }),
  ),
  name: Schema.String.annotate({
    description:
      'The name for the new cloned campaign. It is a string. The name needs to be unique compared to other campaigns in the portal.',
    jsonSchemaExamples: [null],
  }),
  notes: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Additional notes or comments about the cloned campaign. It is a string. This value is optional.',
      jsonSchemaExamples: [null],
    }),
  ),
  shouldCloneDraftNodes: Schema.Boolean.annotate({
    description:
      'A boolean indicating whether draft nodes should be cloned. By default this is true.',
    jsonSchemaExamples: [null],
  }),
  shouldCloneEdges: Schema.Boolean.annotate({
    description: 'A boolean indicating whether edges should be cloned. By default this is true.',
    jsonSchemaExamples: [null],
  }),
  shouldCloneStickyNotes: Schema.Boolean.annotate({
    description:
      'A boolean indicating whether sticky notes should be cloned. By default this is true.',
    jsonSchemaExamples: [null],
  }),
  shouldCloneTasks: Schema.Boolean.annotate({
    description: 'A boolean indicating whether tasks should be cloned. By default this is true.',
    jsonSchemaExamples: [null],
  }),
  shouldCloneTrackingUrls: Schema.Boolean.annotate({
    description:
      'A boolean indicating whether tracking URLs should be cloned. By default this is true.',
    jsonSchemaExamples: [null],
  }),
  sourceCampaignGuid: Schema.String.annotate({
    description: 'The unique identifier of the campaign to be cloned. It is a string.',
    jsonSchemaExamples: [null],
  }),
  startDate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The start date for the cloned campaign. It is a string in ISO 8601 format (YYYY-MM-DD). If omitted, this will match the start date of the source campaign.',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({ jsonSchemaExamples: [null] })

export type PublicCampaignCloneInput = Schema.Schema.Type<typeof PublicCampaignCloneInputSchema>

export const PublicCampaignCloneResponseSchema = Schema.Struct({
  campaignGuid: Schema.String.annotate({
    description: 'The unique identifier for the newly cloned campaign.',
    jsonSchemaExamples: [null],
  }),
  status: Schema.Literals(['COMPLETE', 'FAILED', 'PARTIAL_FAILURE', 'PENDING']).annotate({
    description:
      "The status of the cloning operation. Valid values include 'PENDING', 'COMPLETE', 'FAILED', and 'PARTIAL_FAILURE'.",
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type PublicCampaignCloneResponse = Schema.Schema.Type<
  typeof PublicCampaignCloneResponseSchema
>

export const PublicSpendItemInputSchema = Schema.Struct({
  amount: Schema.Number.annotate({
    description: 'The monetary value of the spend item, represented as a number.',
    jsonSchemaExamples: [null],
  }),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string providing additional details or context about the spend item.',
      jsonSchemaExamples: [null],
    }),
  ),
  name: Schema.String.annotate({
    description: 'The name of the spend item, represented as a string.',
    jsonSchemaExamples: [null],
  }),
  order: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'An integer indicating the order or sequence of the spend item within a list.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type PublicSpendItemInput = Schema.Schema.Type<typeof PublicSpendItemInputSchema>

export const RevenueAttributionAggregateSchema = Schema.Struct({
  contactsNumber: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'An integer representing the number of contacts associated with the campaign.',
      jsonSchemaExamples: [null],
    }),
  ),
  currencyCode: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({
      description:
        "A string representing the currency code for the financial amounts, following ISO 4217 standards. Valid values include currency codes like 'USD', 'EUR', 'JPY', etc.",
      jsonSchemaExamples: [null],
    }),
  ),
  dealAmount: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'A number representing the total amount from deals associated with the campaign.',
      jsonSchemaExamples: [null],
    }),
  ),
  dealsNumber: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'An integer indicating the number of deals associated with the campaign.',
      jsonSchemaExamples: [null],
    }),
  ),
  revenueAmount: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'A number indicating the total revenue amount attributed to the campaign.',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({ jsonSchemaExamples: [null] })

export type RevenueAttributionAggregate = Schema.Schema.Type<
  typeof RevenueAttributionAggregateSchema
>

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
      name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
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
      sort: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
    }),
  ),
  response: Schema.toStandardSchemaV1(CollectionResponseWithTotalPublicCampaignSchema),
})

export const postMarketingCampaigns202609Handler = defineHandler({
  json: Schema.toStandardSchemaV1(PublicCampaignInputSchema),
  response: Schema.toStandardSchemaV1(PublicCampaignSchema),
})

export const getMarketingCampaigns202609AssetTypesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(CollectionResponseStringNoPagingSchema),
})

export const postMarketingCampaigns202609BatchArchiveHandler = defineHandler({
  json: Schema.toStandardSchemaV1(BatchInputPublicCampaignDeleteInputSchema),
})

export const postMarketingCampaigns202609BatchCreateHandler = defineHandler({
  json: Schema.toStandardSchemaV1(BatchInputPublicCampaignInputSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Union([BatchResponsePublicCampaignSchema, BatchResponsePublicCampaignWithErrorsSchema]),
  ),
})

export const postMarketingCampaigns202609BatchReadHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      endDate: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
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
      startDate: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
    }),
  ),
  json: Schema.toStandardSchemaV1(BatchInputPublicCampaignReadInputSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Union([
      BatchResponsePublicCampaignWithAssetsSchema,
      BatchResponsePublicCampaignWithAssetsWithErrorsSchema,
    ]),
  ),
})

export const postMarketingCampaigns202609BatchUpdateHandler = defineHandler({
  json: Schema.toStandardSchemaV1(BatchInputPublicCampaignBatchUpdateItemSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Union([BatchResponsePublicCampaignSchema, BatchResponsePublicCampaignWithErrorsSchema]),
  ),
})

export const postMarketingCampaigns202609CloneHandler = defineHandler({
  json: Schema.toStandardSchemaV1(PublicCampaignCloneInputSchema),
  response: Schema.toStandardSchemaV1(PublicCampaignCloneResponseSchema),
})

export const getMarketingCampaigns202609CloneAssetTypesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(CollectionResponseStringNoPagingSchema),
})

export const getMarketingCampaigns202609CloneCampaignGuidStatusHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ campaignGuid: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
  ),
  response: Schema.toStandardSchemaV1(PublicCampaignCloneResponseSchema),
})

export const getMarketingCampaigns202609CampaignGuidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ campaignGuid: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      endDate: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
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
      startDate: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
    }),
  ),
  response: Schema.toStandardSchemaV1(PublicCampaignWithAssetsSchema),
})

export const deleteMarketingCampaigns202609CampaignGuidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ campaignGuid: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
  ),
})

export const patchMarketingCampaigns202609CampaignGuidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ campaignGuid: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
  ),
  json: Schema.toStandardSchemaV1(PublicCampaignInputSchema),
  response: Schema.toStandardSchemaV1(PublicCampaignSchema),
})

export const getMarketingCampaigns202609CampaignGuidAssetsAssetTypeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      assetType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
      campaignGuid: Schema.String.annotate({ jsonSchemaExamples: [null] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      after: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
      endDate: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
      limit: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
      startDate: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
    }),
  ),
  response: Schema.toStandardSchemaV1(CollectionResponsePublicCampaignAssetForwardPagingSchema),
})

export const putMarketingCampaigns202609CampaignGuidAssetsAssetTypeAssetIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      assetId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
      assetType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
      campaignGuid: Schema.String.annotate({ jsonSchemaExamples: [null] }),
    }),
  ),
})

export const deleteMarketingCampaigns202609CampaignGuidAssetsAssetTypeAssetIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        assetId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        assetType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        campaignGuid: Schema.String.annotate({ jsonSchemaExamples: [null] }),
      }),
    ),
  })

export const postMarketingCampaigns202609CampaignGuidBudgetHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ campaignGuid: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
  ),
  json: Schema.toStandardSchemaV1(PublicBudgetItemInputSchema),
  response: Schema.toStandardSchemaV1(PublicBudgetItemSchema),
})

export const getMarketingCampaigns202609CampaignGuidBudgetTotalsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ campaignGuid: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
  ),
  response: Schema.toStandardSchemaV1(PublicBudgetTotalsSchema),
})

export const getMarketingCampaigns202609CampaignGuidBudgetBudgetIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      budgetId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ).annotate({ jsonSchemaExamples: [null] }),
      campaignGuid: Schema.String.annotate({ jsonSchemaExamples: [null] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(PublicBudgetItemSchema),
})

export const putMarketingCampaigns202609CampaignGuidBudgetBudgetIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      budgetId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ).annotate({ jsonSchemaExamples: [null] }),
      campaignGuid: Schema.String.annotate({ jsonSchemaExamples: [null] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(PublicBudgetItemInputSchema),
  response: Schema.toStandardSchemaV1(PublicBudgetItemSchema),
})

export const deleteMarketingCampaigns202609CampaignGuidBudgetBudgetIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      budgetId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ).annotate({ jsonSchemaExamples: [null] }),
      campaignGuid: Schema.String.annotate({ jsonSchemaExamples: [null] }),
    }),
  ),
})

export const getMarketingCampaigns202609CampaignGuidReportsContactsContactTypeHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        campaignGuid: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        contactType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        after: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
        endDate: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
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
        startDate: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
      }),
    ),
    response: Schema.toStandardSchemaV1(CollectionResponseContactReferenceForwardPagingSchema),
  })

export const getMarketingCampaigns202609CampaignGuidReportsMetricsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ campaignGuid: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      endDate: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
      startDate: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
    }),
  ),
  response: Schema.toStandardSchemaV1(MetricsCountersSchema),
})

export const getMarketingCampaigns202609CampaignGuidReportsRevenueHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ campaignGuid: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      attributionModel: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
      endDate: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
      startDate: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
    }),
  ),
  response: Schema.toStandardSchemaV1(RevenueAttributionAggregateSchema),
})

export const postMarketingCampaigns202609CampaignGuidSpendHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ campaignGuid: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
  ),
  json: Schema.toStandardSchemaV1(PublicSpendItemInputSchema),
  response: Schema.toStandardSchemaV1(PublicSpendItemSchema),
})

export const getMarketingCampaigns202609CampaignGuidSpendSpendIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      campaignGuid: Schema.String.annotate({ jsonSchemaExamples: [null] }),
      spendId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ).annotate({ jsonSchemaExamples: [null] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(PublicSpendItemSchema),
})

export const putMarketingCampaigns202609CampaignGuidSpendSpendIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      campaignGuid: Schema.String.annotate({ jsonSchemaExamples: [null] }),
      spendId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ).annotate({ jsonSchemaExamples: [null] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(PublicSpendItemInputSchema),
  response: Schema.toStandardSchemaV1(PublicSpendItemSchema),
})

export const deleteMarketingCampaigns202609CampaignGuidSpendSpendIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      campaignGuid: Schema.String.annotate({ jsonSchemaExamples: [null] }),
      spendId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ).annotate({ jsonSchemaExamples: [null] }),
    }),
  ),
})
