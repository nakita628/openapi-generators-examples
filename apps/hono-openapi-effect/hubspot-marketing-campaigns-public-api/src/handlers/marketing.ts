import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  BatchInputPublicCampaignBatchUpdateItemSchema,
  BatchInputPublicCampaignDeleteInputSchema,
  BatchInputPublicCampaignInputSchema,
  BatchInputPublicCampaignReadInputSchema,
  BatchResponsePublicCampaignSchema,
  BatchResponsePublicCampaignWithAssetsSchema,
  BatchResponsePublicCampaignWithAssetsWithErrorsSchema,
  BatchResponsePublicCampaignWithErrorsSchema,
  CollectionResponseContactReferenceForwardPagingSchema,
  CollectionResponsePublicCampaignAssetForwardPagingSchema,
  CollectionResponseStringNoPagingSchema,
  CollectionResponseWithTotalPublicCampaignSchema,
  MetricsCountersSchema,
  PublicBudgetItemSchema,
  PublicBudgetItemInputSchema,
  PublicBudgetTotalsSchema,
  PublicCampaignSchema,
  PublicCampaignCloneInputSchema,
  PublicCampaignCloneResponseSchema,
  PublicCampaignInputSchema,
  PublicCampaignWithAssetsSchema,
  PublicSpendItemSchema,
  PublicSpendItemInputSchema,
  RevenueAttributionAggregateSchema,
  ErrorResponse,
} from '../components'

export const marketingHandler = new Hono()
  .get(
    '/marketing/campaigns/2026-09',
    describeRoute({
      tags: ['Basic'],
      summary: 'Retrieve campaigns',
      description:
        'Retrieve a page of marketing campaigns from your HubSpot account. This endpoint allows you to sort, filter, and paginate through campaigns, making it useful for managing and analyzing your marketing efforts.',
      operationId: 'get-/marketing/campaigns/2026-09',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(CollectionResponseWithTotalPublicCampaignSchema),
              ),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [{ oauth2: ['marketing.campaigns.read'] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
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
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] }))),
            ).annotate({ jsonSchemaExamples: [null] }),
          ),
          sort: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/marketing/campaigns/2026-09',
    describeRoute({
      tags: ['Basic'],
      summary: 'Create a campaign',
      description:
        "Create a campaign with the specified properties and receive a copy of the object, including its ID. Read-only and non-existent properties will result in a 400 error. Note: The 'hs_goal' property is deprecated and will be ignored if provided.",
      operationId: 'post-/marketing/campaigns/2026-09',
      responses: {
        '201': {
          description: 'successful operation',
          headers: {
            Location: {
              description: 'URL of the newly created resource',
              style: 'simple',
              explode: false,
              schema: { type: 'string', example: null },
            },
          },
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PublicCampaignSchema)),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [{ oauth2: ['marketing.campaigns.write'] }],
    }),
    validator('json', Schema.toStandardSchemaV1(PublicCampaignInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/campaigns/2026-09/asset-types',
    describeRoute({
      tags: ['Assets'],
      summary: 'Retrieve asset types',
      description:
        'List all supported campaign asset types. This endpoint allows you to retrieve a list of asset types that can be used in campaigns, which is useful for understanding the available options when creating or managing campaign assets.',
      operationId: 'get-/marketing/campaigns/2026-09/asset-types',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CollectionResponseStringNoPagingSchema)),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [{ oauth2: ['marketing.campaigns.read'] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/marketing/campaigns/2026-09/batch/archive',
    describeRoute({
      tags: ['Batch'],
      summary: 'Batch archive campaigns',
      description:
        'Delete a batch of campaigns using their identifiers. This endpoint allows you to efficiently remove multiple campaigns at once, streamlining the process of managing campaign data. It is particularly useful for cleaning up outdated or unnecessary campaigns in bulk.',
      operationId: 'post-/marketing/campaigns/2026-09/batch/archive',
      responses: { '204': { description: 'No content', content: {} }, default: ErrorResponse },
      security: [{ oauth2: ['marketing.campaigns.write'] }],
    }),
    validator('json', Schema.toStandardSchemaV1(BatchInputPublicCampaignDeleteInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/marketing/campaigns/2026-09/batch/create',
    describeRoute({
      tags: ['Batch'],
      summary: 'Batch create campaigns',
      description:
        "Create a batch of marketing campaigns with specified properties. This endpoint allows for the creation of multiple campaigns in a single request. Note that the 'hs_goal' property is deprecated and will be ignored if included in the request.",
      operationId: 'post-/marketing/campaigns/2026-09/batch/create',
      responses: {
        '201': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BatchResponsePublicCampaignSchema)),
              example: null,
            },
          },
        },
        '207': {
          description: 'multiple statuses',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(BatchResponsePublicCampaignWithErrorsSchema),
              ),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [{ oauth2: ['marketing.campaigns.write'] }],
    }),
    validator('json', Schema.toStandardSchemaV1(BatchInputPublicCampaignInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/marketing/campaigns/2026-09/batch/read',
    describeRoute({
      tags: ['Batch'],
      summary: 'Batch retrieve campaigns',
      description:
        'Retrieve a batch of campaigns using specified parameters. This endpoint allows you to filter campaigns by date range and select specific properties to include in the response. It is useful for obtaining detailed information about multiple campaigns at once.',
      operationId: 'post-/marketing/campaigns/2026-09/batch/read',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(BatchResponsePublicCampaignWithAssetsSchema),
              ),
              example: null,
            },
          },
        },
        '207': {
          description: 'multiple statuses',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(BatchResponsePublicCampaignWithAssetsWithErrorsSchema),
              ),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [{ oauth2: ['marketing.campaigns.read'] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          endDate: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
          properties: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] }))),
            ).annotate({ jsonSchemaExamples: [null] }),
          ),
          startDate: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(BatchInputPublicCampaignReadInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/marketing/campaigns/2026-09/batch/update',
    describeRoute({
      tags: ['Batch'],
      summary: 'Batch update campaigns',
      description:
        "Update a batch of campaigns with the specified properties. This endpoint allows you to modify multiple campaigns in a single request. Note: The 'hs_goal' property is deprecated and will be ignored if provided.",
      operationId: 'post-/marketing/campaigns/2026-09/batch/update',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BatchResponsePublicCampaignSchema)),
              example: null,
            },
          },
        },
        '207': {
          description: 'multiple statuses',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(BatchResponsePublicCampaignWithErrorsSchema),
              ),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [{ oauth2: ['marketing.campaigns.write'] }],
    }),
    validator('json', Schema.toStandardSchemaV1(BatchInputPublicCampaignBatchUpdateItemSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/marketing/campaigns/2026-09/clone',
    describeRoute({
      tags: ['Advanced'],
      summary: 'Clone a campaign',
      description:
        'Clone a campaign identified by sourceCampaignGuid in the request body. The cloned campaign will have its own GUID and the provided properties. Asset cloning is performed asynchronously. Use the clone-status endpoint to check progress.',
      operationId:
        'post-/marketing/campaigns/2026-09/clone_/marketing/campaigns/2026-09-beta/clone',
      responses: {
        '201': {
          description: 'successful operation',
          headers: {
            Location: {
              description: 'URL of the newly created resource',
              style: 'simple',
              explode: false,
              schema: { type: 'string', example: null },
            },
          },
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PublicCampaignCloneResponseSchema)),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [{ oauth2: ['marketing.campaigns.write'] }],
    }),
    validator('json', Schema.toStandardSchemaV1(PublicCampaignCloneInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/campaigns/2026-09/clone/asset-types',
    describeRoute({
      tags: ['Assets'],
      summary: 'Retrieve cloneable asset types',
      description:
        'List the portal-wide asset types that can be cloned in a campaign clone operation.',
      operationId:
        'get-/marketing/campaigns/2026-09/clone/asset-types_/marketing/campaigns/2026-09-beta/clone/asset-types',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CollectionResponseStringNoPagingSchema)),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [{ oauth2: ['marketing.campaigns.read'] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/campaigns/2026-09/clone/:campaignGuid/status',
    describeRoute({
      tags: ['Basic'],
      summary: 'Retrieve clone status',
      description:
        'Check the status of an asynchronous campaign clone operation. The campaignGuid path parameter should be the GUID of the new campaign returned by the clone endpoint.',
      operationId:
        'get-/marketing/campaigns/2026-09/clone/{campaignGuid}/status_/marketing/campaigns/2026-09-beta/clone/{campaignGuid}/status',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PublicCampaignCloneResponseSchema)),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [{ oauth2: ['marketing.campaigns.write'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ campaignGuid: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/campaigns/2026-09/:campaignGuid',
    describeRoute({
      tags: ['Basic'],
      summary: 'Retrieve a campaign',
      description:
        "Retrieve details of a specific marketing campaign identified by its internal ID. This endpoint allows you to access campaign information and associated assets. It is useful for obtaining campaign data for analysis or reporting purposes. If the properties to be returned are not defined with the 'properties' query parameter, the response will include an empty properties map. ",
      operationId: 'get-/marketing/campaigns/2026-09/{campaignGuid}',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PublicCampaignWithAssetsSchema)),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [{ oauth2: ['marketing.campaigns.read'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ campaignGuid: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          endDate: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
          properties: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] }))),
            ).annotate({ jsonSchemaExamples: [null] }),
          ),
          startDate: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/marketing/campaigns/2026-09/:campaignGuid',
    describeRoute({
      tags: ['Basic'],
      summary: 'Delete a campaign',
      description:
        'Delete a specified campaign from the system. This operation will remove the campaign identified by the given campaignGuid from your HubSpot account.',
      operationId: 'delete-/marketing/campaigns/2026-09/{campaignGuid}',
      responses: { '204': { description: 'No content', content: {} }, default: ErrorResponse },
      security: [{ oauth2: ['marketing.campaigns.write'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ campaignGuid: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/marketing/campaigns/2026-09/:campaignGuid',
    describeRoute({
      tags: ['Basic'],
      summary: 'Update a campaign',
      description:
        "Perform a partial update of a campaign identified by the specified ID. Provided property values will be overwritten. Read-only and non-existent properties will result in a 400 error. Property values can be cleared by passing an empty string. Note: The 'hs_goal' property is deprecated and will be ignored if provided.",
      operationId: 'patch-/marketing/campaigns/2026-09/{campaignGuid}',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PublicCampaignSchema)),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [{ oauth2: ['marketing.campaigns.write'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ campaignGuid: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(PublicCampaignInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/campaigns/2026-09/:campaignGuid/assets/:assetType',
    describeRoute({
      tags: ['Assets'],
      summary: 'Retrieve assets',
      description:
        'List all assets of a specific campaign by asset type. This endpoint allows you to retrieve various assets associated with a campaign, filtered by the type of asset. It supports pagination to handle large sets of results.',
      operationId: 'get-/marketing/campaigns/2026-09/{campaignGuid}/assets/{assetType}',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(CollectionResponsePublicCampaignAssetForwardPagingSchema),
              ),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [{ oauth2: ['marketing.campaigns.read'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assetType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          campaignGuid: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          after: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
          endDate: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
          limit: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
          startDate: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/marketing/campaigns/2026-09/:campaignGuid/assets/:assetType/:assetId',
    describeRoute({
      tags: ['Assets'],
      summary: 'Add asset',
      description:
        'Associate an asset with a specific campaign. This operation links an asset of a specified type and ID to a campaign identified by its unique campaignGuid. It is useful for organizing and managing campaign assets within HubSpot. \n\nIf an asset has just been created, a 400 error may appear in the response when trying to add the new asset. It is recommended to wait a few minutes before trying again. ',
      operationId: 'put-/marketing/campaigns/2026-09/{campaignGuid}/assets/{assetType}/{assetId}',
      responses: { '204': { description: 'No content', content: {} }, default: ErrorResponse },
      security: [{ oauth2: ['marketing.campaigns.write'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assetId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          assetType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          campaignGuid: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/marketing/campaigns/2026-09/:campaignGuid/assets/:assetType/:assetId',
    describeRoute({
      tags: ['Assets'],
      summary: 'Remove asset',
      description:
        "Disassociate an asset from a specified campaign. This operation removes the link between the asset and the campaign, effectively detaching the asset from the campaign's context.",
      operationId:
        'delete-/marketing/campaigns/2026-09/{campaignGuid}/assets/{assetType}/{assetId}',
      responses: { '204': { description: 'No content', content: {} }, default: ErrorResponse },
      security: [{ oauth2: ['marketing.campaigns.write'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assetId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          assetType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          campaignGuid: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/marketing/campaigns/2026-09/:campaignGuid/budget',
    describeRoute({
      tags: ['Budget'],
      summary: 'Add budget item',
      description:
        'Add a new budget item to the specified campaign. This endpoint allows you to associate financial allocations with a campaign, enabling better tracking and management of campaign budgets.',
      operationId: 'post-/marketing/campaigns/2026-09/{campaignGuid}/budget',
      responses: {
        '201': {
          description: 'successful operation',
          headers: {
            Location: {
              description: 'URL of the newly created resource',
              style: 'simple',
              explode: false,
              schema: { type: 'string', example: null },
            },
          },
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PublicBudgetItemSchema)),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [{ oauth2: ['marketing.campaigns.write'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ campaignGuid: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(PublicBudgetItemInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/campaigns/2026-09/:campaignGuid/budget/totals',
    describeRoute({
      tags: ['Budget'],
      summary: 'Retrieve budget details',
      description:
        'Retrieve detailed budget and spending information, including totals, for a specific marketing campaign. This endpoint provides insights into the financial aspects of a campaign, helping users to manage and analyze budget allocations and spending patterns effectively.',
      operationId: 'get-/marketing/campaigns/2026-09/{campaignGuid}/budget/totals',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PublicBudgetTotalsSchema)),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [{ oauth2: ['marketing.campaigns.read'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ campaignGuid: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/campaigns/2026-09/:campaignGuid/budget/:budgetId',
    describeRoute({
      tags: ['Budget'],
      summary: 'Retrieve budget item',
      description:
        'Retrieve a specific budget item associated with a campaign using its unique budget ID. This endpoint is useful for accessing detailed information about a particular budget item within a campaign, allowing for review and analysis of budget allocations.',
      operationId: 'get-/marketing/campaigns/2026-09/{campaignGuid}/budget/{budgetId}',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PublicBudgetItemSchema)),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [{ oauth2: ['marketing.campaigns.read'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          budgetId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).annotate({ jsonSchemaExamples: [null] }),
          campaignGuid: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/marketing/campaigns/2026-09/:campaignGuid/budget/:budgetId',
    describeRoute({
      tags: ['Budget'],
      summary: 'Update budget item',
      description:
        'Update a specific budget item by ID within a marketing campaign. This endpoint allows you to modify the details of a budget item associated with a campaign, identified by its unique campaignGuid and budgetId. Use this to adjust budget allocations or update budget-related information for a campaign.',
      operationId: 'put-/marketing/campaigns/2026-09/{campaignGuid}/budget/{budgetId}',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PublicBudgetItemSchema)),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [{ oauth2: ['marketing.campaigns.write'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          budgetId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).annotate({ jsonSchemaExamples: [null] }),
          campaignGuid: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(PublicBudgetItemInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/marketing/campaigns/2026-09/:campaignGuid/budget/:budgetId',
    describeRoute({
      tags: ['Budget'],
      summary: 'Delete budget item',
      description:
        'Delete a specific budget item by its ID from a campaign. This operation is useful for removing budget allocations that are no longer needed or were added in error.',
      operationId: 'delete-/marketing/campaigns/2026-09/{campaignGuid}/budget/{budgetId}',
      responses: { '204': { description: 'No content', content: {} }, default: ErrorResponse },
      security: [{ oauth2: ['marketing.campaigns.write'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          budgetId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).annotate({ jsonSchemaExamples: [null] }),
          campaignGuid: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/campaigns/2026-09/:campaignGuid/reports/contacts/:contactType',
    describeRoute({
      tags: ['Reports'],
      summary: 'Retrieve contact IDs',
      description:
        'Fetch the list of contact IDs for the specified campaign and contact type. This endpoint allows you to retrieve contact information associated with a particular campaign, filtered by the type of contact. It supports pagination and date filtering to manage large sets of data effectively.',
      operationId: 'get-/marketing/campaigns/2026-09/{campaignGuid}/reports/contacts/{contactType}',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(CollectionResponseContactReferenceForwardPagingSchema),
              ),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [{ oauth2: ['marketing.campaigns.read'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          campaignGuid: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          contactType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/campaigns/2026-09/:campaignGuid/reports/metrics',
    describeRoute({
      tags: ['Reports'],
      summary: 'Retrieve metrics',
      description:
        'Fetch the metrics of a specific marketing campaign using its unique identifier. This endpoint allows you to gather insights into campaign performance over a specified date range.',
      operationId: 'get-/marketing/campaigns/2026-09/{campaignGuid}/reports/metrics',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(MetricsCountersSchema)),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [{ oauth2: ['marketing.campaigns.read'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ campaignGuid: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          endDate: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
          startDate: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/campaigns/2026-09/:campaignGuid/reports/revenue',
    describeRoute({
      tags: ['Reports'],
      summary: 'Retrieve revenue report',
      description:
        'Fetch revenue attribution report data for a specific campaign. This endpoint allows you to retrieve detailed revenue attribution metrics, which can be filtered by attribution model and date range. This data is useful for analyzing the financial impact of marketing campaigns.',
      operationId: 'get-/marketing/campaigns/2026-09/{campaignGuid}/reports/revenue',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RevenueAttributionAggregateSchema)),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [
        { oauth2: ['marketing.campaigns.revenue.read'] },
        { oauth2: ['marketing.campaigns.revenue.lite.read'] },
        { oauth2: ['marketing.campaigns.revenue.full.read'] },
      ],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ campaignGuid: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          attributionModel: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: [null] }),
          ),
          endDate: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
          startDate: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/marketing/campaigns/2026-09/:campaignGuid/spend',
    describeRoute({
      tags: ['Spend'],
      summary: 'Create spend item',
      description:
        'Create a new campaign spend item for a specified campaign. This endpoint allows you to add financial details related to campaign expenditures, which can help in tracking and managing marketing budgets effectively.',
      operationId: 'post-/marketing/campaigns/2026-09/{campaignGuid}/spend',
      responses: {
        '201': {
          description: 'successful operation',
          headers: {
            Location: {
              description: 'URL of the newly created resource',
              style: 'simple',
              explode: false,
              schema: { type: 'string', example: null },
            },
          },
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PublicSpendItemSchema)),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [{ oauth2: ['marketing.campaigns.write'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ campaignGuid: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(PublicSpendItemInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketing/campaigns/2026-09/:campaignGuid/spend/:spendId',
    describeRoute({
      tags: ['Spend'],
      summary: 'Retrieve spend Item',
      description:
        'Retrieve a specific campaign spend item using its unique spendId. This endpoint allows you to access detailed information about a particular spend item associated with a campaign, which can be useful for tracking and managing campaign expenses.',
      operationId: 'get-/marketing/campaigns/2026-09/{campaignGuid}/spend/{spendId}',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PublicSpendItemSchema)),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [{ oauth2: ['marketing.campaigns.read'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          campaignGuid: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          spendId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/marketing/campaigns/2026-09/:campaignGuid/spend/:spendId',
    describeRoute({
      tags: ['Spend'],
      summary: 'Update spend item',
      description:
        'Update a specific campaign spend item by its unique spendId. This operation allows you to modify the details of an existing spend item associated with a campaign, such as its amount or description.',
      operationId: 'put-/marketing/campaigns/2026-09/{campaignGuid}/spend/{spendId}',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PublicSpendItemSchema)),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [{ oauth2: ['marketing.campaigns.write'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          campaignGuid: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          spendId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(PublicSpendItemInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/marketing/campaigns/2026-09/:campaignGuid/spend/:spendId',
    describeRoute({
      tags: ['Spend'],
      summary: 'Delete spend item',
      description:
        'Delete a specific campaign spend item by its ID. This operation is useful for managing and cleaning up spend records associated with a particular marketing campaign.',
      operationId: 'delete-/marketing/campaigns/2026-09/{campaignGuid}/spend/{spendId}',
      responses: { '204': { description: 'No content', content: {} }, default: ErrorResponse },
      security: [{ oauth2: ['marketing.campaigns.write'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          campaignGuid: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          spendId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
