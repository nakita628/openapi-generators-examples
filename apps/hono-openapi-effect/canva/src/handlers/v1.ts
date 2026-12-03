import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  GetDesignAnalyticsResponseSchema,
  GetDesignAnalyticsViewersResponseSchema,
  GetDesignAnalyticsViewsOverTimeResponseSchema,
  GetDesignAnalyticsPageViewsRequestSchema,
  GetDesignAnalyticsPageViewsResponseSchema,
  GetDesignAnalyticsLinksResponseSchema,
  GetAppJwksResponseSchema,
  CreateUrlAssetUploadJobRequestSchema,
  CreateUrlAssetUploadJobResponseSchema,
  GetUrlAssetUploadJobResponseSchema,
  GetAssetResponseSchema,
  UpdateAssetRequestSchema,
  UpdateAssetResponseSchema,
  CreateAssetUploadJobResponseSchema,
  GetAssetUploadJobResponseSchema,
  CreateDesignAutofillJobRequestSchema,
  CreateDesignAutofillJobResponseSchema,
  GetDesignAutofillJobResponseSchema,
  ListBrandTemplatesResponseSchema,
  GetBrandTemplateResponseSchema,
  GetBrandTemplateDatasetResponseSchema,
  PublishBrandTemplateRequestSchema,
  PublishBrandTemplateResponseSchema,
  CreateCommentRequestSchema,
  CreateReplyV2RequestSchema,
  CreateCommentResponseSchema,
  CreateThreadResponseSchema,
  CreateThreadRequestSchema,
  CreateReplyV2ResponseSchema,
  GetThreadResponseSchema,
  GetReplyResponseSchema,
  ListRepliesResponseSchema,
  GetSigningPublicKeysResponseSchema,
  GetListDesignResponseSchema,
  CreateDesignRequestSchema,
  CreateDesignResponseSchema,
  CreatePrintPartnerDesignRequestSchema,
  CreatePrintPartnerDesignResponseSchema,
  GetDesignResponseSchema,
  GetPrintPartnerDesignResponseSchema,
  GetDesignPagesResponseSchema,
  GetDesignExportFormatsResponseSchema,
  GetDesignDatasetResponseSchema,
  CreateDesignGenerationJobRequestV2Schema,
  CreateDesignGenerationJobResponseV2Schema,
  GetDesignGenerationJobResponseV2Schema,
  CreateDesignImportJobResponseSchema,
  GetDesignImportJobResponseSchema,
  CreateUrlImportJobRequestSchema,
  CreateUrlImportJobResponseSchema,
  GetUrlImportJobResponseSchema,
  CreateImageToDesignImportJobRequestSchema,
  CreateImageToDesignImportJobResponseSchema,
  GetImageToDesignImportJobResponseSchema,
  ErrorSchema,
  FeatureQuotaExceededErrorSchema,
  OauthErrorSchema,
  CreateDesignExportJobRequestSchema,
  CreateDesignExportJobResponseSchema,
  CreatePrintPartnerDesignExportJobRequestSchema,
  CreatePrintPartnerDesignExportJobResponseSchema,
  GetDesignExportJobResponseSchema,
  FolderItemTypeSchema,
  GetFolderResponseSchema,
  CreateFolderRequestSchema,
  CreateFolderResponseSchema,
  UpdateFolderRequestSchema,
  UpdateFolderResponseSchema,
  ListFolderItemsResponseSchema,
  MoveFolderItemRequestSchema,
  CreateImageGenerationJobRequestSchema,
  CreateImageGenerationJobResponseSchema,
  GetImageGenerationJobResponseSchema,
  CreateImageTransformationJobRequestSchema,
  CreateImageTransformationJobResponseSchema,
  GetImageTransformationJobResponseSchema,
  JsonWebKeySetSchema,
  CreateDesignMergeJobRequestSchema,
  CreateDesignMergeJobResponseSchema,
  GetDesignMergeJobResponseSchema,
  ExchangeAccessTokenRequestSchema,
  ExchangeAccessTokenResponseSchema,
  IntrospectTokenRequestSchema,
  IntrospectTokenResponseSchema,
  RevokeTokensRequestSchema,
  RevokeTokensResponseSchema,
  UserInfoResponseSchema,
  CreateDesignResizeJobRequestSchema,
  CreateDesignResizeJobResponseSchema,
  GetDesignResizeJobResponseSchema,
  UsersMeResponseSchema,
  UserProfileResponseSchema,
  GetUserCapabilitiesResponseSchema,
} from '../components'

export const v1Handler = new Hono()
  .get(
    '/v1/designs/:designId/analytics',
    describeRoute({
      description:
        "<Warning>\n\nThis API is currently provided as a preview. Be aware of the following:\n\n- There might be unannounced breaking changes.\n- Any breaking changes to preview APIs won't produce a new [API version](https://www.canva.dev/docs/apps/rest-apis/versions/).\n- Public apps that use preview APIs will not pass the review process, and can't be made available to all Canva users.\n\n</Warning>\n\n<Availability>\nTo use this API, your app must act on behalf of a user who is a member of a [Canva Enterprise](https://www.canva.com/enterprise/) organization.\n</Availability>\n\nGets the aggregated analytics for a design.\n\nThe response includes total views, unique viewers, and view duration metrics.",
      operationId: 'getDesignAnalytics',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetDesignAnalyticsResponseSchema)),
            },
          },
          description: 'OK',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                analytics_invalid_design_id: {
                  $ref: '#/components/examples/AnalyticsInvalidDesignIdError',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              examples: {
                invalid_access_token: { $ref: '#/components/examples/InvalidAccessToken' },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': {
              examples: {
                analytics_permission_denied: {
                  $ref: '#/components/examples/AnalyticsPermissionDeniedError',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                analytics_design_not_found: {
                  $ref: '#/components/examples/AnalyticsDesignNotFoundError',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Not Found',
        },
        '429': {
          content: {
            'application/json': {
              examples: {
                too_many_requests: { $ref: '#/components/examples/TooManyRequestsError' },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Too Many Requests',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Error Response',
        },
      },
      security: [{ oauthAuthCode: ['design:content:read'] }],
      tags: ['analytics'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ designId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/designs/:designId/analytics/viewers',
    describeRoute({
      description:
        "<Warning>\n\nThis API is currently provided as a preview. Be aware of the following:\n\n- There might be unannounced breaking changes.\n- Any breaking changes to preview APIs won't produce a new [API version](https://www.canva.dev/docs/apps/rest-apis/versions/).\n- Public apps that use preview APIs will not pass the review process, and can't be made available to all Canva users.\n\n</Warning>\n\n<Availability>\nTo use this API, your app must act on behalf of a user who is a member of a [Canva Enterprise](https://www.canva.com/enterprise/) organization.\n</Availability>\n\nLists viewers for a design, ordered by most recent view first.",
      operationId: 'getDesignAnalyticsViewers',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetDesignAnalyticsViewersResponseSchema)),
            },
          },
          description: 'OK',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                analytics_invalid_query_parameter: {
                  $ref: '#/components/examples/ExpectedLongQueryParam',
                },
                analytics_invalid_continuation_token: {
                  $ref: '#/components/examples/AnalyticsInvalidContinuationError',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              examples: {
                invalid_access_token: { $ref: '#/components/examples/InvalidAccessToken' },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': {
              examples: {
                analytics_permission_denied: {
                  $ref: '#/components/examples/AnalyticsPermissionDeniedError',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                analytics_design_not_found: {
                  $ref: '#/components/examples/AnalyticsDesignNotFoundError',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Not Found',
        },
        '429': {
          content: {
            'application/json': {
              examples: {
                too_many_requests: { $ref: '#/components/examples/TooManyRequestsError' },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Too Many Requests',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Error Response',
        },
      },
      security: [{ oauthAuthCode: ['design:content:read'] }],
      tags: ['analytics'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ designId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)) }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          link_id: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)).annotate({
              jsonSchemaExamples: ['hddb98a3716'],
            }),
          ),
          first_viewed_after: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ).annotate({ jsonSchemaExamples: [1745452800] }),
          ),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(50)))
            .annotate({ jsonSchemaExamples: [50] }),
          continuation: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
                'RkFGMgXlsVTDbMd:MR3L0QjiaUzycIAjx0yMyuNiV0OildoiOwL0x32G4NjNu4FwtAQNxowUQNMMYN',
              ],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/designs/:designId/analytics/views-over-time',
    describeRoute({
      description:
        "<Warning>\n\nThis API is currently provided as a preview. Be aware of the following:\n\n- There might be unannounced breaking changes.\n- Any breaking changes to preview APIs won't produce a new [API version](https://www.canva.dev/docs/apps/rest-apis/versions/).\n- Public apps that use preview APIs will not pass the review process, and can't be made available to all Canva users.\n\n</Warning>\n\n<Availability>\nTo use this API, your app must act on behalf of a user who is a member of a [Canva Enterprise](https://www.canva.com/enterprise/) organization.\n</Availability>\n\nLists the view counts over time for a design.\n\nEach response item represents one time bucket.",
      operationId: 'getDesignAnalyticsViewsOverTime',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(GetDesignAnalyticsViewsOverTimeResponseSchema),
              ),
            },
          },
          description: 'OK',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                analytics_invalid_query_parameter: {
                  $ref: '#/components/examples/ExpectedLongQueryParam',
                },
                analytics_invalid_time_range: {
                  $ref: '#/components/examples/AnalyticsInvalidTimeRangeError',
                },
                analytics_invalid_timezone: {
                  $ref: '#/components/examples/AnalyticsInvalidTimezoneError',
                },
                analytics_invalid_continuation_token: {
                  $ref: '#/components/examples/AnalyticsInvalidContinuationError',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              examples: {
                invalid_access_token: { $ref: '#/components/examples/InvalidAccessToken' },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': {
              examples: {
                analytics_permission_denied: {
                  $ref: '#/components/examples/AnalyticsPermissionDeniedError',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                analytics_design_not_found: {
                  $ref: '#/components/examples/AnalyticsDesignNotFoundError',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Not Found',
        },
        '429': {
          content: {
            'application/json': {
              examples: {
                too_many_requests: { $ref: '#/components/examples/TooManyRequestsError' },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Too Many Requests',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Error Response',
        },
      },
      security: [{ oauthAuthCode: ['design:content:read'] }],
      tags: ['analytics'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ designId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)) }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start_time: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ).annotate({ jsonSchemaExamples: [1745452800] }),
          ),
          end_time: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ).annotate({ jsonSchemaExamples: [1748044800] }),
          ),
          timezone: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('+00:00')),
          ).annotate({ jsonSchemaExamples: ['600'] }),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(50)))
            .annotate({ jsonSchemaExamples: [50] }),
          continuation: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
                'RkFGMgXlsVTDbMd:MR3L0QjiaUzycIAjx0yMyuNiV0OildoiOwL0x32G4NjNu4FwtAQNxowUQNMMYN',
              ],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/designs/:designId/analytics/page-views',
    describeRoute({
      description:
        "<Warning>\n\nThis API is currently provided as a preview. Be aware of the following:\n\n- There might be unannounced breaking changes.\n- Any breaking changes to preview APIs won't produce a new [API version](https://www.canva.dev/docs/apps/rest-apis/versions/).\n- Public apps that use preview APIs will not pass the review process, and can't be made available to all Canva users.\n\n</Warning>\n\n<Availability>\nTo use this API, your app must act on behalf of a user who is a member of a [Canva Enterprise](https://www.canva.com/enterprise/) organization.\n</Availability>\n\nLists the page-level view duration data for a design.\n\nThe request body can include page filters and pagination controls.",
      operationId: 'getDesignAnalyticsPageViews',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(GetDesignAnalyticsPageViewsResponseSchema),
              ),
            },
          },
          description: 'OK',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                analytics_invalid_request_body: {
                  $ref: '#/components/examples/FailedToReadRequestBody',
                },
                analytics_invalid_page_views_filter: {
                  $ref: '#/components/examples/AnalyticsInvalidPageViewsFilterError',
                },
                analytics_invalid_continuation_token: {
                  $ref: '#/components/examples/AnalyticsInvalidContinuationError',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              examples: {
                invalid_access_token: { $ref: '#/components/examples/InvalidAccessToken' },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': {
              examples: {
                analytics_permission_denied: {
                  $ref: '#/components/examples/AnalyticsPermissionDeniedError',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                analytics_design_not_found: {
                  $ref: '#/components/examples/AnalyticsDesignNotFoundError',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Not Found',
        },
        '429': {
          content: {
            'application/json': {
              examples: {
                too_many_requests: { $ref: '#/components/examples/TooManyRequestsError' },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Too Many Requests',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Error Response',
        },
      },
      security: [{ oauthAuthCode: ['design:content:read'] }],
      tags: ['analytics'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ designId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(GetDesignAnalyticsPageViewsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/designs/:designId/analytics/links',
    describeRoute({
      description:
        "<Warning>\n\nThis API is currently provided as a preview. Be aware of the following:\n\n- There might be unannounced breaking changes.\n- Any breaking changes to preview APIs won't produce a new [API version](https://www.canva.dev/docs/apps/rest-apis/versions/).\n- Public apps that use preview APIs will not pass the review process, and can't be made available to all Canva users.\n\n</Warning>\n\n<Availability>\nTo use this API, your app must act on behalf of a user who is a member of a [Canva Enterprise](https://www.canva.com/enterprise/) organization.\n</Availability>\n\nLists trackable links and their metrics for a design.",
      operationId: 'getDesignAnalyticsLinks',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetDesignAnalyticsLinksResponseSchema)),
            },
          },
          description: 'OK',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                analytics_invalid_query_parameter: {
                  $ref: '#/components/examples/ExpectedLongQueryParam',
                },
                analytics_invalid_continuation_token: {
                  $ref: '#/components/examples/AnalyticsInvalidContinuationError',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              examples: {
                invalid_access_token: { $ref: '#/components/examples/InvalidAccessToken' },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': {
              examples: {
                analytics_permission_denied: {
                  $ref: '#/components/examples/AnalyticsPermissionDeniedError',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                analytics_design_not_found: {
                  $ref: '#/components/examples/AnalyticsDesignNotFoundError',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Not Found',
        },
        '429': {
          content: {
            'application/json': {
              examples: {
                too_many_requests: { $ref: '#/components/examples/TooManyRequestsError' },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Too Many Requests',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Error Response',
        },
      },
      security: [{ oauthAuthCode: ['design:content:read'] }],
      tags: ['analytics'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ designId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)) }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(50)))
            .annotate({ jsonSchemaExamples: [50] }),
          continuation: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
                'RkFGMgXlsVTDbMd:MR3L0QjiaUzycIAjx0yMyuNiV0OildoiOwL0x32G4NjNu4FwtAQNxowUQNMMYN',
              ],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/apps/:appId/jwks',
    describeRoute({
      description:
        'Returns the Json Web Key Set (public keys) of an app. These keys are used to\nverify JWTs sent to app backends.',
      operationId: 'getAppJwks',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetAppJwksResponseSchema)),
            },
          },
          description: 'OK',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                auth_keys_not_found: { $ref: '#/components/examples/AuthKeysNotFoundError' },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Not Found',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Error Response',
        },
      },
      tags: ['app'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ appId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/assets/:assetId',
    describeRoute({
      description: 'You can retrieve the metadata of an asset by specifying its `assetId`.',
      operationId: 'getAsset',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetAssetResponseSchema)),
            },
          },
          description: 'OK',
        },
        '403': {
          content: {
            'application/json': {
              examples: {
                asset_access_not_allowed: {
                  $ref: '#/components/examples/AssetAccessNotAllowedError',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              examples: { asset_not_found: { $ref: '#/components/examples/AssetNotFoundError' } },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Not Found',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Error Response',
        },
      },
      security: [{ oauthAuthCode: ['asset:read'] }],
      tags: ['asset'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ assetId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/assets/:assetId',
    describeRoute({
      description:
        "You can delete an asset by specifying its `assetId`. This operation mirrors the behavior\nin the Canva UI. Deleting an item moves it to the trash.\nDeleting an asset doesn't remove it from designs that already use it.",
      operationId: 'deleteAsset',
      responses: {
        '204': { description: 'OK' },
        '403': {
          content: {
            'application/json': {
              examples: {
                asset_delete_not_allowed: {
                  $ref: '#/components/examples/AssetDeleteNotAllowedError',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              examples: { asset_not_found: { $ref: '#/components/examples/AssetNotFoundError' } },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Not Found',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Error Response',
        },
      },
      security: [{ oauthAuthCode: ['asset:write'] }],
      tags: ['asset'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ assetId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/assets/:assetId',
    describeRoute({
      description:
        'You can update the name and tags of an asset by specifying its `assetId`. Updating the tags\nreplaces all existing tags of the asset.',
      operationId: 'updateAsset',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UpdateAssetResponseSchema)),
            },
          },
          description: 'OK',
        },
        '403': {
          content: {
            'application/json': {
              examples: {
                asset_update_not_allowed: {
                  $ref: '#/components/examples/AssetUpdateNotAllowedError',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              examples: { asset_not_found: { $ref: '#/components/examples/AssetNotFoundError' } },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Not Found',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Error Response',
        },
      },
      security: [{ oauthAuthCode: ['asset:write'] }],
      tags: ['asset'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ assetId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(UpdateAssetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/asset-uploads',
    describeRoute({
      description:
        "Starts a new [asynchronous job](https://www.canva.dev/docs/apps/rest-apis/requests-responses/#asynchronous-job-endpoints) to upload an asset to the user's content library. Supported file types for assets are listed in the [Assets API overview](https://www.canva.dev/docs/apps/rest-apis/reference/assets/).\n\nThe request format for this endpoint is an `application/octet-stream` body of bytes. Attach\ninformation about the upload using an `Asset-Upload-Metadata` header.\n\n\n<Note>\n\nFor more information on the workflow for using asynchronous jobs, see [API requests and responses](https://www.canva.dev/docs/apps/rest-apis/requests-responses/#asynchronous-job-endpoints). You can check the status and get the results of asset upload jobs created with this API using the [Get asset upload job API](https://www.canva.dev/docs/apps/rest-apis/reference/assets/get-asset-upload-job/).\n\n</Note>",
      operationId: 'CreateAssetUploadJob',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                in_progress: { $ref: '#/components/examples/InProgressAssetUploadJobExample' },
                success: { $ref: '#/components/examples/SuccessAssetUploadJobExample' },
                failed: { $ref: '#/components/examples/FailedAssetUploadJobExample' },
              },
              schema: resolver(Schema.toStandardSchemaV1(CreateAssetUploadJobResponseSchema)),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Error Response',
        },
      },
      security: [
        { oauthClientCredentials: ['service:asset:write'] },
        { oauthAuthCode: ['asset:write'] },
      ],
      tags: ['asset'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/asset-uploads/:jobId',
    describeRoute({
      description:
        'Get the result of an asset upload job that was created using the [Create asset upload job API](https://www.canva.dev/docs/apps/rest-apis/reference/assets/create-asset-upload-job/).\n\nYou might need to make multiple requests to this endpoint until you get a `success` or `failed` status. For more information on the workflow for using asynchronous jobs, see [API requests and responses](https://www.canva.dev/docs/apps/rest-apis/requests-responses/#asynchronous-job-endpoints).',
      operationId: 'GetAssetUploadJob',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                in_progress: { $ref: '#/components/examples/InProgressAssetUploadJobExample' },
                success: { $ref: '#/components/examples/SuccessAssetUploadJobExample' },
                failed: { $ref: '#/components/examples/FailedAssetUploadJobExample' },
              },
              schema: resolver(Schema.toStandardSchemaV1(GetAssetUploadJobResponseSchema)),
            },
          },
          description: 'OK',
        },
        '403': {
          content: {
            'application/json': {
              examples: {
                asset_access_not_allowed: {
                  $ref: '#/components/examples/AssetAccessNotAllowedError',
                },
                asset_upload_job_not_creator: {
                  $ref: '#/components/examples/AssetUploadJobNotCreatorError',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                asset_not_found: { $ref: '#/components/examples/AssetNotFoundError' },
                asset_upload_job_not_found: {
                  $ref: '#/components/examples/AssetUploadJobNotFoundError',
                },
                job_id_not_found: { $ref: '#/components/examples/AssetJobIdNotFoundError' },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Not Found',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Error Response',
        },
      },
      security: [
        { oauthClientCredentials: ['service:asset:read'] },
        { oauthAuthCode: ['asset:read'] },
      ],
      tags: ['asset'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ jobId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/url-asset-uploads',
    describeRoute({
      description:
        "Starts a new [asynchronous job](https://www.canva.dev/docs/apps/rest-apis/requests-responses/#asynchronous-job-endpoints) to upload an asset from a URL to the user's content library. Supported file types for assets are listed in the [Assets API overview](https://www.canva.dev/docs/apps/rest-apis/reference/assets/).\n\n<Note>\n Uploading a video asset from a URL is limited to a maximum 100MB file size. For importing larger video files, use the [Create asset upload job API](https://www.canva.dev/docs/apps/rest-apis/reference/assets/create-asset-upload-job/).\n</Note>\n\n<Note>\nFor more information on the workflow for using asynchronous jobs, see [API requests and responses](https://www.canva.dev/docs/apps/rest-apis/requests-responses/#asynchronous-job-endpoints). You can check the status and get the results of asset upload jobs created with this API using the [Get asset upload job via URL API](https://www.canva.dev/docs/apps/rest-apis/reference/assets/get-url-asset-upload-job/).\n</Note>",
      operationId: 'createUrlAssetUploadJob',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                in_progress: { $ref: '#/components/examples/InProgressAssetUploadJobExample' },
                success: { $ref: '#/components/examples/SuccessAssetUploadJobExample' },
                failed: { $ref: '#/components/examples/FailedAssetUploadJobExample' },
              },
              schema: resolver(Schema.toStandardSchemaV1(CreateUrlAssetUploadJobResponseSchema)),
            },
          },
          description: 'OK',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                url_invalid: { $ref: '#/components/examples/AssetUrlInvalidError' },
                asset_upload_already_exists: {
                  $ref: '#/components/examples/AssetUploadAlreadyExistsError',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Bad Request',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                job_with_id_not_found: {
                  $ref: '#/components/examples/AssetJobWithIdNotFoundError',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Not Found',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Error Response',
        },
      },
      security: [
        { oauthClientCredentials: ['service:asset:write'] },
        { oauthAuthCode: ['asset:write'] },
      ],
      tags: ['asset'],
    }),
    validator('json', Schema.toStandardSchemaV1(CreateUrlAssetUploadJobRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/url-asset-uploads/:jobId',
    describeRoute({
      description:
        'Get the result of an asset upload job that was created using the [Create asset upload job via URL API](https://www.canva.dev/docs/apps/rest-apis/reference/assets/create-url-asset-upload-job/).\n\nYou might need to make multiple requests to this endpoint until you get a `success` or `failed` status. For more information on the workflow for using asynchronous jobs, see [API requests and responses](https://www.canva.dev/docs/apps/rest-apis/requests-responses/#asynchronous-job-endpoints).',
      operationId: 'getUrlAssetUploadJob',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                in_progress: { $ref: '#/components/examples/InProgressAssetUploadJobExample' },
                success: { $ref: '#/components/examples/SuccessAssetUploadJobExample' },
                failed: { $ref: '#/components/examples/FailedAssetUploadJobExample' },
              },
              schema: resolver(Schema.toStandardSchemaV1(GetUrlAssetUploadJobResponseSchema)),
            },
          },
          description: 'OK',
        },
        '403': {
          content: {
            'application/json': {
              examples: {
                get_this_job_status_not_allowed: {
                  $ref: '#/components/examples/GetThisJobStatusNotAllowedError',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              examples: { job_not_found: { $ref: '#/components/examples/AssetJobNotFoundError' } },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Not Found',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Error Response',
        },
      },
      security: [
        { oauthClientCredentials: ['service:asset:read'] },
        { oauthAuthCode: ['asset:read'] },
      ],
      tags: ['asset'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ jobId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/autofills',
    describeRoute({
      description:
        "<Availability>\nAutofill for designs and brand templates is available when your app acts on behalf of a user on Canva Pro (including Canva Education and Canva for Nonprofits), Canva Teams, or Canva Enterprise. Usage limits will be introduced in the future.\n</Availability>\n\nStarts a new [asynchronous job](https://www.canva.dev/docs/apps/rest-apis/requests-responses/#asynchronous-job-endpoints) to autofill a Canva design using input data. Use the `type` field to choose the source of the design:\n\n- `create_from_brand_template`: autofill a new design from a brand template. If `type` isn't specified in the request, the request type is assumed to be `create_from_brand_template`. To get a list of input data fields for a brand template, use the [Get brand template dataset API](https://www.canva.dev/docs/apps/rest-apis/reference/brand-templates/get-brand-template-dataset/).\n- `create_from_design`: autofill a new design from an existing design that contains autofill data fields. To get the input data fields for an existing design, use the [Get design dataset\nAPI](https://www.canva.dev/docs/apps/rest-apis/reference/designs/get-design-dataset/).\n- `update_design`: autofill an existing design in place, rather than creating a new design. To get the input data fields for the design, use the [Get design dataset API](https://www.canva.dev/docs/apps/rest-apis/reference/designs/get-design-dataset/).\n\nData fields in brand templates or designs might change (for example, they might be renamed or removed). If you provide data for a field name that doesn't exist, it's silently skipped. Use the Get dataset APIs to confirm the current fields before creating an autofill job.\n\nAvailable data field types to autofill include:\n\n- Images (which you can autofill with an image or a video asset)\n- Text\n- Charts\n- Sheets\n\nNOTE: For more information on the workflow for using asynchronous jobs, see [API requests and responses](https://www.canva.dev/docs/apps/rest-apis/requests-responses/#asynchronous-job-endpoints). You can check the status and get the results of autofill jobs created with this API using the [Get design autofill job API](https://www.canva.dev/docs/apps/rest-apis/reference/autofills/get-design-autofill-job/).",
      operationId: 'createDesignAutofillJob',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                in_progress: { $ref: '#/components/examples/InProgressAutofillJobExample' },
                success: { $ref: '#/components/examples/SuccessAutofillJobExample' },
                failed: { $ref: '#/components/examples/FailedAutofillJobExample' },
              },
              schema: resolver(Schema.toStandardSchemaV1(CreateDesignAutofillJobResponseSchema)),
            },
          },
          description: 'OK',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                design_title_invalid: { $ref: '#/components/examples/DesignTitleInvalidError' },
                chart_data_processing_unsupported: {
                  $ref: '#/components/examples/ChartDataProcessingUnsupportedError',
                },
                invalid_brand_template_id: {
                  $ref: '#/components/examples/InvalidBrandTemplateIdError',
                },
                design_not_fillable: { $ref: '#/components/examples/DesignNotFillableError' },
                autofill_data_invalid: { $ref: '#/components/examples/AutofillDataInvalidError' },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Bad Request',
        },
        '403': {
          content: {
            'application/json': {
              examples: {
                brand_template_forbidden: {
                  $ref: '#/components/examples/BrandTemplateForbiddenError',
                },
                autofill_design_forbidden: {
                  $ref: '#/components/examples/AutofillDesignForbiddenError',
                },
                autofill_feature_forbidden: {
                  $ref: '#/components/examples/AutofillFeatureForbiddenError',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                brand_template_not_found: {
                  $ref: '#/components/examples/BrandTemplateNotFoundError',
                },
                autofill_design_not_found: {
                  $ref: '#/components/examples/AutofillDesignNotFoundError',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Not Found',
        },
        '429': {
          content: {
            'application/json': {
              examples: {
                autofill_feature_quota_exceeded: {
                  $ref: '#/components/examples/AutofillFeatureQuotaExceededError',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(FeatureQuotaExceededErrorSchema)),
            },
          },
          description: 'Too Many Requests',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Error Response',
        },
      },
      security: [
        { oauthClientCredentials: ['service:design:content:write'] },
        { oauthAuthCode: ['design:content:write'] },
      ],
      tags: ['autofill'],
    }),
    validator('json', Schema.toStandardSchemaV1(CreateDesignAutofillJobRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/autofills/:jobId',
    describeRoute({
      description:
        '<Availability>\nAutofill for designs and brand templates is available when your app acts on behalf of a user on Canva Pro (including Canva Education and Canva for Nonprofits), Canva Teams, or Canva Enterprise. Usage limits will be introduced in the future.\n</Availability>\n\nGet the result of a design autofill job that was created using the [Create design autofill job\nAPI](https://www.canva.dev/docs/apps/rest-apis/reference/autofills/create-design-autofill-job/).\n\nYou might need to make multiple requests to this endpoint until you get a `success` or `failed` status. For more information on the workflow for using asynchronous jobs, see [API requests and responses](https://www.canva.dev/docs/apps/rest-apis/requests-responses/#asynchronous-job-endpoints).',
      operationId: 'getDesignAutofillJob',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                in_progress: { $ref: '#/components/examples/InProgressAutofillJobExample' },
                success: { $ref: '#/components/examples/SuccessAutofillJobExample' },
                failed: { $ref: '#/components/examples/FailedAutofillJobExample' },
              },
              schema: resolver(Schema.toStandardSchemaV1(GetDesignAutofillJobResponseSchema)),
            },
          },
          description: 'OK',
        },
        '403': {
          content: {
            'application/json': {
              examples: {
                design_autofill_job_forbidden: {
                  $ref: '#/components/examples/DesignAutofillJobForbiddenError',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                design_autofill_job_not_found: {
                  $ref: '#/components/examples/DesignAutofillJobNotFoundError',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Not Found',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Error Response',
        },
      },
      security: [
        { oauthClientCredentials: ['service:design:meta:read'] },
        { oauthAuthCode: ['design:meta:read'] },
      ],
      tags: ['autofill'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ jobId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/brand-templates',
    describeRoute({
      description:
        "AVAILABILITY: To use this API, your app must act on behalf of a user that's on a Canva plan with access to brand templates (such as Canva Pro, Canva Teams, or Canva Enterprise).\n\nGet a list of the [brand templates](https://www.canva.com/help/publish-team-template/) the user has access to.",
      operationId: 'listBrandTemplates',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListBrandTemplatesResponseSchema)),
            },
          },
          description: 'OK',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                invalid_continuation: { $ref: '#/components/examples/InvalidContinuationError' },
                design_type_not_available: {
                  $ref: '#/components/examples/DesignTypeNotAvailableError',
                },
                unable_to_fetch_designs: {
                  $ref: '#/components/examples/UnableToFetchDesignsError',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Bad Request',
        },
        '403': {
          content: {
            'application/json': {
              examples: {
                find_brand_templates_forbidden: {
                  $ref: '#/components/examples/FindBrandTemplatesForbiddenError',
                },
                not_allowed_to_access_design_list: {
                  $ref: '#/components/examples/ListDesignsForbiddenError',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Forbidden',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Error Response',
        },
      },
      security: [
        { oauthClientCredentials: ['service:brandtemplate:meta:read'] },
        { oauthAuthCode: ['brandtemplate:meta:read'] },
      ],
      tags: ['brand_template'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.optionalKey(Schema.String),
          continuation: Schema.optionalKey(Schema.String),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
          ownership: Schema.Literals(['any', 'owned', 'shared']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('any')),
          ),
          sort_by: Schema.Literals([
            'relevance',
            'modified_descending',
            'modified_ascending',
            'title_descending',
            'title_ascending',
          ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('relevance'))),
          dataset: Schema.Literals(['any', 'non_empty']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('any')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/brand-templates',
    describeRoute({
      description:
        "<Warning>\n\nThis API is currently provided as a preview. Be aware of the following:\n\n- There might be unannounced breaking changes.\n- Any breaking changes to preview APIs won't produce a new [API version](https://www.canva.dev/docs/apps/rest-apis/versions/).\n- Public apps that use preview APIs will not pass the review process, and can't be made available to all Canva users.\n\n</Warning>\n\nAVAILABILITY: To use this API, your app must act on behalf of a user that's on a Canva plan with access to brand templates (such as Canva Pro, Canva Teams, or Canva Enterprise). Additionally, the user must have one of the following [roles](https://www.canva.com/help/roles-and-permissions/): Team admin, Brand designer, Organization admin, or Organization designer.\n\nPublishes a design as a [brand template](https://www.canva.com/help/publish-team-template/). Brand templates are design templates that can be shared across a team for consistent content creation.\n\nThis API supports two workflows:\n\n- **Initial publish**: If the design is not linked to an existing brand template, a new brand template is created.\n- **Republish**: If the design is a draft of an existing brand template (created by editing an existing template), the existing template is updated with the changes.\n\nThe API returns the published brand template immediately.\n\n<Note>\nThe `thumbnail` field might be `null` immediately after publishing, as thumbnails are generated asynchronously. You can use the [Get brand template API](https://www.canva.dev/docs/apps/rest-apis/reference/brand-templates/get-brand-template/) to retrieve the thumbnail once it's ready. The brand template's `view_url` and `create_url` are available immediately.\n</Note>",
      operationId: 'publishBrandTemplate',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                success: { $ref: '#/components/examples/PublishBrandTemplateSuccessExample' },
              },
              schema: resolver(Schema.toStandardSchemaV1(PublishBrandTemplateResponseSchema)),
            },
          },
          description: 'OK',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                invalid_design_id: { $ref: '#/components/examples/InvalidDesignIdError' },
                resource_limit_exceeded: {
                  $ref: '#/components/examples/ResourceLimitExceededError',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Bad Request - includes validation errors and other bad request errors',
        },
        '403': {
          content: {
            'application/json': {
              examples: {
                publish_permission_denied: {
                  $ref: '#/components/examples/PublishPermissionDeniedError',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                publish_brand_template_design_not_found: {
                  $ref: '#/components/examples/PublishBrandTemplateDesignNotFoundError',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Not Found',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Error Response',
        },
      },
      security: [{ oauthAuthCode: ['brandtemplate:content:write'] }],
      tags: ['brand_template'],
    }),
    validator('json', Schema.toStandardSchemaV1(PublishBrandTemplateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/brand-templates/:brandTemplateId',
    describeRoute({
      description:
        "AVAILABILITY: To use this API, your app must act on behalf of a user that's on a Canva plan with access to brand templates (such as Canva Pro, Canva Teams, or Canva Enterprise).\n\nRetrieves the metadata for a brand template.",
      operationId: 'getBrandTemplate',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetBrandTemplateResponseSchema)),
            },
          },
          description: 'OK',
        },
        '403': {
          content: {
            'application/json': {
              examples: {
                get_brand_template_permission_denied: {
                  $ref: '#/components/examples/GetBrandTemplatePermissionDeniedError',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                get_brand_template_not_found: {
                  $ref: '#/components/examples/GetBrandTemplateNotFoundError',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Not Found',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Error Response',
        },
      },
      security: [
        { oauthClientCredentials: ['service:brandtemplate:meta:read'] },
        { oauthAuthCode: ['brandtemplate:meta:read'] },
      ],
      tags: ['brand_template'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          brandTemplateId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/brand-templates/:brandTemplateId/dataset',
    describeRoute({
      description:
        "AVAILABILITY: To use this API, your app must act on behalf of a user that's on a Canva plan with access to brand templates (such as Canva Pro, Canva Teams, or Canva Enterprise).\n\nGets the dataset definition of a brand template. If the brand\ntemplate contains autofill data fields, this API returns an object with the data field\nnames and the type of data they accept.\n\n<Note>\n\nTo get the dataset definition of a design, use the\n[Get design dataset API](https://www.canva.dev/docs/apps/rest-apis/reference/designs/get-design-dataset/).\n\n</Note>\n\nAvailable data field types include:\n\n- Images (which you can autofill with an image or a video asset)\n- Text\n- Charts\n- Sheets\n\nYou can autofill a brand template using the [Create a design autofill job\nAPI](https://www.canva.dev/docs/apps/rest-apis/reference/autofills/create-design-autofill-job/).",
      operationId: 'getBrandTemplateDataset',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetBrandTemplateDatasetResponseSchema)),
            },
          },
          description: 'OK',
        },
        '403': {
          content: {
            'application/json': {
              examples: {
                get_brand_template_dataset_permission_denied: {
                  $ref: '#/components/examples/GetBrandTemplateDatasetPermissionDeniedError',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                get_brand_template_dataset_not_found: {
                  $ref: '#/components/examples/GetBrandTemplateDatasetNotFoundError',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Not Found',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Error Response',
        },
      },
      security: [
        { oauthClientCredentials: ['service:brandtemplate:content:read'] },
        { oauthAuthCode: ['brandtemplate:content:read'] },
      ],
      tags: ['brand_template'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          brandTemplateId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/comments',
    describeRoute({
      deprecated: true,
      description:
        "<Warning>\n\nThis preview API is deprecated. You should use the [Create thread](https://www.canva.dev/docs/apps/rest-apis/reference/comments/create-thread/) API instead.\n\n</Warning>\n\nCreate a new top-level comment on a design.\nFor information on comments and how they're used in the Canva UI, see the\n[Canva Help Center](https://www.canva.com/help/comments/). A design can have a maximum\nof 1000 comments.",
      operationId: 'createComment',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CreateCommentResponseSchema)),
            },
          },
          description: 'OK',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                assignee_not_mentioned: { $ref: '#/components/examples/AssigneeNotMentionedError' },
                message_too_long: { $ref: '#/components/examples/MessageTooLongError' },
                invalid_mention_ids: { $ref: '#/components/examples/InvalidMentionIdsError' },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Bad Request',
        },
        '403': {
          content: {
            'application/json': {
              examples: {
                too_many_comments: { $ref: '#/components/examples/TooManyCommentsError' },
                not_allowed_to_comment: { $ref: '#/components/examples/NotAllowedToCommentError' },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                design_not_found: { $ref: '#/components/examples/DesignNotFoundError' },
                mentioned_user_not_found: {
                  $ref: '#/components/examples/MentionedUserNotFoundError',
                },
                mentioned_team_not_found: {
                  $ref: '#/components/examples/MentionedTeamNotFoundError',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Not Found',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Error Response',
        },
      },
      security: [{ oauthAuthCode: ['comment:write'] }],
      tags: ['comment'],
    }),
    validator('json', Schema.toStandardSchemaV1(CreateCommentRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/designs/:designId/comments/:threadId/replies',
    describeRoute({
      description:
        "<Warning>\nThis API is currently provided as a preview. Be aware of the following:\n- There might be unannounced breaking changes.\n- Any breaking changes to preview APIs won't produce a new [API version](https://www.canva.dev/docs/apps/rest-apis/versions/).\n- Public apps that use preview APIs will not pass the review process, and can't be made available to all Canva users.\n</Warning>\n\nRetrieves a list of replies for a comment or suggestion thread on a design.\n\nFor information on comments and how they're used in the Canva UI, see the\n[Canva Help Center](https://www.canva.com/help/comments/).",
      operationId: 'listReplies',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListRepliesResponseSchema)),
            },
          },
          description: 'OK',
        },
        '403': {
          content: {
            'application/json': {
              examples: {
                not_allowed_to_fetch_replies: {
                  $ref: '#/components/examples/NotAllowedToFetchRepliesError',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                design_or_thread_not_found: {
                  $ref: '#/components/examples/DesignOrThreadNotFoundError',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Not Found',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Error Response',
        },
      },
      security: [{ oauthAuthCode: ['comment:read'] }],
      tags: ['comment'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          designId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)),
          threadId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(50)))
            .annotate({ description: 'The number of replies to return.' }),
          continuation: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/designs/:designId/comments/:threadId/replies',
    describeRoute({
      description:
        "<Warning>\n\nThis API is currently provided as a preview. Be aware of the following:\n\n- There might be unannounced breaking changes.\n- Any breaking changes to preview APIs won't produce a new [API version](https://www.canva.dev/docs/apps/rest-apis/versions/).\n- Public apps that use preview APIs will not pass the review process, and can't be made available to all Canva users.\n\n</Warning>\n\nCreates a reply to a comment or suggestion thread on a design.\nTo reply to an existing thread, you must provide the ID of the thread\nwhich is returned when a thread is created, or from the `thread_id` value\nof an existing reply in the thread. Each thread can\nhave a maximum of 100 replies created for it.\n\nFor information on comments and how they're used in the Canva UI, see the\n[Canva Help Center](https://www.canva.com/help/comments/).",
      operationId: 'createReply',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CreateReplyV2ResponseSchema)),
            },
          },
          description: 'OK',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                message_too_long: { $ref: '#/components/examples/MessageTooLongError' },
                invalid_mention_ids: { $ref: '#/components/examples/InvalidMentionIdsError' },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Bad Request',
        },
        '403': {
          content: {
            'application/json': {
              examples: {
                too_many_replies: { $ref: '#/components/examples/TooManyRepliesError' },
                not_allowed_to_reply: { $ref: '#/components/examples/NotAllowedToReplyError' },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                design_or_comment_not_found: {
                  $ref: '#/components/examples/DesignOrCommentNotFoundForReplyError',
                },
                mentioned_user_not_found: {
                  $ref: '#/components/examples/MentionedUserNotFoundError',
                },
                mentioned_team_not_found: {
                  $ref: '#/components/examples/MentionedTeamNotFoundError',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Not Found',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Error Response',
        },
      },
      security: [{ oauthAuthCode: ['comment:write'] }],
      tags: ['comment'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          designId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)),
          threadId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(CreateReplyV2RequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/designs/:designId/comments/:threadId',
    describeRoute({
      description:
        "<Warning>\n\nThis API is currently provided as a preview. Be aware of the following:\n\n- There might be unannounced breaking changes.\n- Any breaking changes to preview APIs won't produce a new [API version](https://www.canva.dev/docs/apps/rest-apis/versions/).\n- Public apps that use preview APIs will not pass the review process, and can't be made available to all Canva users.\n\n</Warning>\n\nGets a comment or suggestion thread on a design.\nTo retrieve a reply to a comment thread, use the [Get reply](https://www.canva.dev/docs/apps/rest-apis/reference/comments/get-reply/) API.\nFor information on comments and how they're used in the Canva UI, see the\n[Canva Help Center](https://www.canva.com/help/comments/).",
      operationId: 'getThread',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetThreadResponseSchema)),
            },
          },
          description: 'OK',
        },
        '403': {
          content: {
            'application/json': {
              examples: {
                not_allowed_to_fetch_comment: {
                  $ref: '#/components/examples/NotAllowedToFetchCommentError',
                },
                not_allowed_to_fetch_suggestion: {
                  $ref: '#/components/examples/NotAllowedToFetchSuggestionError',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                thread_not_found: { $ref: '#/components/examples/ThreadNotFoundError' },
                thread_not_attached_to_design: {
                  $ref: '#/components/examples/ThreadNotAttachedToDesignError',
                },
                suggestion_not_found: { $ref: '#/components/examples/SuggestionNotFoundError' },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Not Found',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Error Response',
        },
      },
      security: [{ oauthAuthCode: ['comment:read'] }],
      tags: ['comment'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          designId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)),
          threadId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/designs/:designId/comments/:threadId/replies/:replyId',
    describeRoute({
      description:
        "<Warning>\n\nThis API is currently provided as a preview. Be aware of the following:\n\n- There might be unannounced breaking changes.\n- Any breaking changes to preview APIs won't produce a new [API version](https://www.canva.dev/docs/apps/rest-apis/versions/).\n- Public apps that use preview APIs will not pass the review process, and can't be made available to all Canva users.\n\n</Warning>\n\nGets a reply to a comment or suggestion thread on a design.\nFor information on comments and how they're used in the Canva UI, see the\n[Canva Help Center](https://www.canva.com/help/comments/).",
      operationId: 'getReply',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetReplyResponseSchema)),
            },
          },
          description: 'OK',
        },
        '403': {
          content: {
            'application/json': {
              examples: {
                not_allowed_to_fetch_reply: {
                  $ref: '#/components/examples/NotAllowedToFetchReplyError',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                reply_not_found: { $ref: '#/components/examples/ReplyNotFoundError' },
                suggestion_reply_not_found: {
                  $ref: '#/components/examples/SuggestionReplyNotFoundError',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Not Found',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Error Response',
        },
      },
      security: [{ oauthAuthCode: ['comment:read'] }],
      tags: ['comment'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          designId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)),
          threadId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)),
          replyId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/designs/:designId/comments',
    describeRoute({
      description:
        "<Warning>\nThis API is currently provided as a preview. Be aware of the following:\n- There might be unannounced breaking changes.\n- Any breaking changes to preview APIs won't produce a new [API version](https://www.canva.dev/docs/apps/rest-apis/versions/).\n- Public apps that use preview APIs will not pass the review process, and can't be made available to all Canva users.\n</Warning>\n\nCreates a new comment thread on a design.\nFor information on comments and how they're used in the Canva UI, see the\n[Canva Help Center](https://www.canva.com/help/comments/).",
      operationId: 'createThread',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CreateThreadResponseSchema)),
            },
          },
          description: 'OK',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                assignee_not_mentioned: { $ref: '#/components/examples/AssigneeNotMentionedError' },
                message_too_long: { $ref: '#/components/examples/MessageTooLongError' },
                invalid_mention_ids: { $ref: '#/components/examples/InvalidMentionIdsError' },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Bad Request',
        },
        '403': {
          content: {
            'application/json': {
              examples: {
                too_many_comments: { $ref: '#/components/examples/TooManyCommentsError' },
                not_allowed_to_comment: { $ref: '#/components/examples/NotAllowedToCommentError' },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                design_not_found: { $ref: '#/components/examples/DesignNotFoundError' },
                mentioned_user_not_found: {
                  $ref: '#/components/examples/MentionedUserNotFoundError',
                },
                mentioned_team_not_found: {
                  $ref: '#/components/examples/MentionedTeamNotFoundError',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Not Found',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Error Response',
        },
      },
      security: [{ oauthAuthCode: ['comment:write'] }],
      tags: ['comment'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ designId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(CreateThreadRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/connect/keys',
    describeRoute({
      description:
        "<Warning>\n\nThis API is currently provided as a preview. Be aware of the following:\n\n- There might be unannounced breaking changes.\n- Any breaking changes to preview APIs won't produce a new [API version](https://www.canva.dev/docs/apps/rest-apis/versions/).\n- Public apps that use preview APIs will not pass the review process, and can't be made available to all Canva users.\n\n</Warning>\n\nThe Keys API (`connect/keys`) is a security measure you can use to verify the authenticity\nof webhooks you receive from the Canva REST APIs. The Keys API returns a\n[JSON Web Key (JWK)](https://www.rfc-editor.org/rfc/rfc7517#section-2), which you can use to\ndecrypt the webhook signature and verify it came from Canva and not a potentially malicious\nactor. This helps to protect your systems from\n[Replay attacks](https://owasp.org/Top10/A08_2021-Software_and_Data_Integrity_Failures/).\n\nThe keys returned by the Keys API can rotate. We recommend you cache the keys you receive\nfrom this API where possible, and only access this API when you receive a webhook signed\nwith an unrecognized key. This allows you to verify webhooks quicker than accessing this API\nevery time you receive a webhook.",
      operationId: 'getSigningPublicKeys',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetSigningPublicKeysResponseSchema)),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Error Response',
        },
      },
      tags: ['connect'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/designs',
    describeRoute({
      description:
        "Lists metadata for all the designs in a Canva user's\n[projects](https://www.canva.com/help/find-designs-and-folders/). You can also:\n\n- Use search terms to filter the listed designs.\n- Show designs either created by, or shared with the user.\n- Sort the results.",
      operationId: 'listDesigns',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetListDesignResponseSchema)),
            },
          },
          description: 'OK',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                invalid_continuation: { $ref: '#/components/examples/InvalidContinuationError' },
                invalid_ownership: { $ref: '#/components/examples/InvalidOwnershipError' },
                invalid_sort_by: { $ref: '#/components/examples/InvalidSortByError' },
                design_type_not_available: {
                  $ref: '#/components/examples/DesignTypeNotAvailableError',
                },
                unable_to_fetch_designs: {
                  $ref: '#/components/examples/UnableToFetchDesignsError',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Bad Request',
        },
        '403': {
          content: {
            'application/json': {
              examples: {
                not_allowed_to_access_design_list: {
                  $ref: '#/components/examples/ListDesignsForbiddenError',
                },
                find_documents_forbidden: {
                  $ref: '#/components/examples/FindDocumentsForbiddenError',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Forbidden',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Error Response',
        },
      },
      security: [{ oauthAuthCode: ['design:meta:read'] }],
      tags: ['design'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ),
          continuation: Schema.optionalKey(Schema.String),
          ownership: Schema.Literals(['any', 'owned', 'shared']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('any')),
          ),
          sort_by: Schema.Literals([
            'relevance',
            'modified_descending',
            'modified_ascending',
            'title_descending',
            'title_ascending',
          ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('relevance'))),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/designs',
    describeRoute({
      description:
        "Creates a new Canva design. To create a new design, you can:\n\n- Use a preset design type.\n- Set height and width dimensions for a custom design.\n\n  NOTE: Custom designs can have a maximum area of 25,000,000 pixels squared (for example, 5000 × 5000 pixels). Each dimension can be between 40 and 8000 pixels, but the total area must stay within this limit.\n- Create a copy of an existing design (currently a [preview feature](https://www.canva.dev/docs/apps/rest-apis/#preview-apis)).\n- Create a new design from a brand template (currently a [preview feature](https://www.canva.dev/docs/apps/rest-apis/#preview-apis)).\n\nFor preset and custom designs, you can also provide the `asset_id` of an asset in the user's [projects](https://www.canva.com/help/find-designs-and-folders/) to add to the new design. Currently, this only supports image assets. To list the assets in a folder in the user's projects, use the [List folder items API](https://www.canva.dev/docs/apps/rest-apis/reference/folders/list-folder-items/).\n\nAn asset provided this way is placed in the design as a single flat image, which the user can move, resize, or replace, but not edit as separate elements. If you want the elements of an image to become separate editable layers in the design, use the [Create image-to-design import job API](https://www.canva.dev/docs/apps/rest-apis/reference/design-imports/create-image-to-design-import-job/) instead.\n\nNOTE: Blank designs created with this API are automatically deleted if they're not edited within 7 days. These blank designs bypass the user's Canva trash and are permanently deleted.",
      operationId: 'createDesign',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CreateDesignResponseSchema)),
            },
          },
          description: 'OK',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                invalid_design_type: { $ref: '#/components/examples/InvalidDesignTypeError' },
                missing_design_type_or_asset_id: {
                  $ref: '#/components/examples/MissingDesignTypeOrAssetIdError',
                },
                blank_design_id: { $ref: '#/components/examples/BlankDesignIdError' },
                blank_brand_template_id: {
                  $ref: '#/components/examples/BlankBrandTemplateIdError',
                },
                asset_id_not_image: { $ref: '#/components/examples/AssetIdNotImageError' },
                invalid_design_dimensions: {
                  $ref: '#/components/examples/InvalidDesignDimensionsError',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Bad Request',
        },
        '403': {
          content: {
            'application/json': {
              examples: {
                asset_access_not_allowed: {
                  $ref: '#/components/examples/AssetAccessNotAllowedError',
                },
                get_design_dataset_permission_denied: {
                  $ref: '#/components/examples/GetDesignDatasetPermissionDeniedError',
                },
                create_design_brand_template_access_denied: {
                  $ref: '#/components/examples/CreateDesignBrandTemplateAccessDeniedError',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                create_design_not_found: {
                  $ref: '#/components/examples/CreateDesignNotFoundError',
                },
                create_brand_template_not_found: {
                  $ref: '#/components/examples/CreateBrandTemplateNotFoundError',
                },
                asset_not_found: { $ref: '#/components/examples/AssetNotFoundError' },
                design_id_not_found: { $ref: '#/components/examples/DesignIdNotFoundError' },
                ref_design_type_not_found: {
                  $ref: '#/components/examples/RefDesignTypeNotFoundError',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Not Found',
        },
        '429': {
          content: {
            'application/json': {
              examples: {
                design_creation_throttled: {
                  $ref: '#/components/examples/CreateDesignThrottledError',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Too Many Requests',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Error Response',
        },
      },
      security: [{ oauthAuthCode: ['design:content:write'] }],
      tags: ['design'],
    }),
    validator('json', Schema.toStandardSchemaV1(CreateDesignRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/designs/:designId',
    describeRoute({
      description:
        'Gets the metadata for a design. This includes owner information, URLs for editing and viewing, and thumbnail information.',
      operationId: 'getDesign',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetDesignResponseSchema)),
            },
          },
          description: 'OK',
        },
        '403': {
          content: {
            'application/json': {
              examples: {
                design_access_forbidden: {
                  $ref: '#/components/examples/DesignAccessForbiddenError',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                design_id_not_found: { $ref: '#/components/examples/DesignIdNotFoundError' },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Not Found',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Error Response',
        },
      },
      security: [{ oauthAuthCode: ['design:meta:read'] }],
      tags: ['design'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ designId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/designs/:designId/pages',
    describeRoute({
      description:
        "<Warning>\n\nThis API is currently provided as a preview. Be aware of the following:\n\n- There might be unannounced breaking changes.\n- Any breaking changes to preview APIs won't produce a new [API version](https://www.canva.dev/docs/apps/rest-apis/versions/).\n- Public apps that use preview APIs will not pass the review process, and can't be made available to all Canva users.\n\n</Warning>\n\nLists metadata for pages in a design, such as page-specific thumbnails.\n\nFor the specified design, you can provide `offset` and `limit` values to specify the range of pages to return.\n\nNOTE: Some design types don't have pages (for example, Canva docs).",
      operationId: 'getDesignPages',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetDesignPagesResponseSchema)),
            },
          },
          description: 'OK',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                design_has_no_pages: { $ref: '#/components/examples/DesignHasNoPagesError' },
                offset_too_large: { $ref: '#/components/examples/DesignPagesOffsetTooLargeError' },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Bad Request',
        },
        '403': {
          content: {
            'application/json': {
              examples: {
                design_access_forbidden: {
                  $ref: '#/components/examples/DesignAccessForbiddenError',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                design_id_not_found: { $ref: '#/components/examples/DesignIdNotFoundError' },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Not Found',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Error Response',
        },
      },
      security: [{ oauthAuthCode: ['design:content:read'] }],
      tags: ['design'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ designId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)) }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(500),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(200),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/designs/:designId/export-formats',
    describeRoute({
      description:
        'Lists the available file formats for [exporting a design](https://www.canva.dev/docs/apps/rest-apis/reference/exports/create-design-export-job/).\n\n<Note>\nThe available export formats depend on the design type and the types of pages in the design.\nEach format includes the page numbers that support it. If a format is supported by every page in the design, its `page_numbers` are omitted.\n</Note>',
      operationId: 'getDesignExportFormats',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetDesignExportFormatsResponseSchema)),
            },
          },
          description: 'OK',
        },
        '403': {
          content: {
            'application/json': {
              examples: {
                design_access_denied: { $ref: '#/components/examples/DesignAccessDeniedError' },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                design_id_not_found: { $ref: '#/components/examples/DesignIdNotFoundError' },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Not Found',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Error Response',
        },
      },
      security: [
        { oauthClientCredentials: ['service:design:content:read'] },
        { oauthAuthCode: ['design:content:read'] },
      ],
      tags: ['design'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ designId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/designs/:designId/dataset',
    describeRoute({
      description:
        'Gets the dataset definition of a design. If the design contains autofill data fields, this API\nreturns an object with the data field names and the type of data they accept.\n\n<Note>\n\nTo get the dataset definition of a brand template, use the\n[Get brand template dataset API](https://www.canva.dev/docs/apps/rest-apis/reference/brand-templates/get-brand-template-dataset/).\n\n</Note>\n\nAvailable data field types include:\n\n- Images (which you can autofill with an image or a video asset)\n- Text\n- Charts\n- Sheets\n\nUse the returned field names and types to build the `data` payload for the\n[Create a design autofill job API](https://www.canva.dev/docs/apps/rest-apis/reference/autofills/create-design-autofill-job/)\nwith `type: create_from_design`.',
      operationId: 'getDesignDataset',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetDesignDatasetResponseSchema)),
            },
          },
          description: 'OK',
        },
        '403': {
          content: {
            'application/json': {
              examples: {
                get_design_dataset_permission_denied: {
                  $ref: '#/components/examples/GetDesignDatasetPermissionDeniedError',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                get_design_dataset_not_found: {
                  $ref: '#/components/examples/GetDesignDatasetDesignNotFoundError',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Not Found',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Error Response',
        },
      },
      security: [
        { oauthClientCredentials: ['service:design:content:read'] },
        { oauthAuthCode: ['design:content:read'] },
      ],
      tags: ['design'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ designId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/print-partner/designs',
    describeRoute({
      description:
        "<Warning>\n\nThis API is currently provided as a preview. Be aware of the following:\n\n- There might be unannounced breaking changes.\n- Any breaking changes to preview APIs won't produce a new [API version](https://www.canva.dev/docs/apps/rest-apis/versions/).\n- Public apps that use preview APIs will not pass the review process, and can't be made available to all Canva users.\n\n</Warning>\n\nAVAILABILITY: This API is only available to Print Partners.\n\nCreates a new Canva design using a Print Partner product ID.\n\nPrint partner proofing information (such as bleed and page constraints) can optionally be provided in the request. The design URLs that are returned include this information, which Canva applies in the editor when opening the design.\n\nNOTE: Blank designs created with this API are automatically deleted if they're not edited within 7 days. These blank designs bypass the user's Canva trash and are permanently deleted.",
      operationId: 'createPrintPartnerDesign',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CreatePrintPartnerDesignResponseSchema)),
            },
          },
          description: 'OK',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                invalid_design_dimensions: {
                  $ref: '#/components/examples/InvalidDesignDimensionsError',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Bad Request',
        },
        '403': {
          content: {
            'application/json': {
              examples: {
                create_print_partner_design_forbidden: {
                  $ref: '#/components/examples/CreatePrintPartnerDesignForbiddenError',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                product_size_not_found: { $ref: '#/components/examples/ProductSizeNotFoundError' },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Not Found',
        },
        '429': {
          content: {
            'application/json': {
              examples: {
                design_creation_throttled: {
                  $ref: '#/components/examples/CreateDesignThrottledError',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Too Many Requests',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Error Response',
        },
      },
      security: [{ oauthAuthCode: ['design:content:write'] }],
      tags: ['design'],
    }),
    validator('json', Schema.toStandardSchemaV1(CreatePrintPartnerDesignRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/print-partner/designs/:designId',
    describeRoute({
      description:
        "<Warning>\n\nThis API is currently provided as a preview. Be aware of the following:\n\n- There might be unannounced breaking changes.\n- Any breaking changes to preview APIs won't produce a new [API version](https://www.canva.dev/docs/apps/rest-apis/versions/).\n- Public apps that use preview APIs will not pass the review process, and can't be made available to all Canva users.\n\n</Warning>\n\nAVAILABILITY: This API is only available to Print Partners.\n\nGets the metadata for a design. This includes owner information, URLs for editing and viewing, and thumbnail information.\n\nPrint partner proofing information (such as bleed and page constraints) isn't stored on Canva, so you can optionally provide it in the request. The design URLs that are returned include this information, which Canva applies in the editor when opening the design.",
      operationId: 'getPrintPartnerDesign',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetPrintPartnerDesignResponseSchema)),
            },
          },
          description: 'OK',
        },
        '403': {
          content: {
            'application/json': {
              examples: {
                get_print_partner_design_forbidden: {
                  $ref: '#/components/examples/GetPrintPartnerDesignForbiddenError',
                },
                design_access_forbidden: {
                  $ref: '#/components/examples/DesignAccessForbiddenError',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                design_id_not_found: { $ref: '#/components/examples/DesignIdNotFoundError' },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Not Found',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Error Response',
        },
      },
      security: [{ oauthAuthCode: ['design:meta:read'] }],
      tags: ['design'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ designId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)) }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bleed: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(150000),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(3000))),
          min_pages: Schema.optionalKey(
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
              .check(
                Schema.isInt32(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(500),
              ),
          ),
          max_pages: Schema.optionalKey(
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
              .check(
                Schema.isInt32(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(500),
              ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/generations',
    describeRoute({
      description:
        "<Warning>\n\nThis API is currently provided as a preview. Be aware of the following:\n\n- There might be unannounced breaking changes.\n- Any breaking changes to preview APIs won't produce a new [API version](https://www.canva.dev/docs/apps/rest-apis/versions/).\n- Public integrations that use preview APIs will not pass the review process, and can't be made available to all Canva users.\n\n</Warning>\n\nStarts a new [asynchronous job](https://www.canva.dev/docs/apps/rest-apis/requests-responses/#asynchronous-job-endpoints) to generate a Canva design from a text brief. A successful job includes metadata for the generated design, which is saved to the user's Canva account.\n\nYou can generate a document or presentation. For presentations, you can also provide an outline of the slides to generate.\n\nRequires the `design_generation` capability. You can check whether the user has this capability using the [Get user capabilities API](https://www.canva.dev/docs/apps/rest-apis/reference/users/get-user-capabilities/).\n\nStarting a job consumes the user's [AI credit allowance](https://www.canva.com/help/ai-access/). If the user has reached their AI allowance limit, the request returns a `402` error with the `credit_quota_exceeded` code. Polling for the result of a job doesn't consume any of the allowance.\n\n<Note>\n\nFor more information on the workflow for using asynchronous jobs, see [API requests and responses](https://www.canva.dev/docs/apps/rest-apis/requests-responses/#asynchronous-job-endpoints). You can check the status and get the results of jobs created with this API using the [Get design generation job API](https://www.canva.dev/docs/apps/rest-apis/reference/generations/get-design-generation-job/).\n\n</Note>",
      operationId: 'createDesignGenerationJobV2',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                accepted: { $ref: '#/components/examples/AcceptedDesignGenerationJobExampleV2' },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(CreateDesignGenerationJobResponseV2Schema),
              ),
            },
          },
          description: 'OK',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                design_generation_invalid_request_v2: {
                  $ref: '#/components/examples/InvalidDesignGenerationRequestErrorV2',
                },
                design_generation_invalid_attachment_v2: {
                  $ref: '#/components/examples/InvalidDesignGenerationInputErrorV2',
                },
                design_generation_too_many_inputs_v2: {
                  $ref: '#/components/examples/TooManyDesignGenerationInputsErrorV2',
                },
                design_generation_unsupported_type_v2: {
                  $ref: '#/components/examples/UnsupportedDesignGenerationTypeErrorV2',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              examples: {
                InvalidClientError: { $ref: '#/components/examples/InvalidClientError' },
                InvalidAccessToken: { $ref: '#/components/examples/InvalidAccessToken' },
                MissingClientCredentialsOrBodyAuthError: {
                  $ref: '#/components/examples/MissingClientCredentialsOrBodyAuthError',
                },
                MalformedAuthorizationHeaderComponents: {
                  $ref: '#/components/examples/MalformedAuthorizationHeaderComponents',
                },
                MalformedAuthorizationHeaderMode: {
                  $ref: '#/components/examples/MalformedAuthorizationHeaderMode',
                },
                TokenIntrospectionFailed: {
                  $ref: '#/components/examples/TokenIntrospectionFailed',
                },
                RevokedAccessToken: { $ref: '#/components/examples/RevokedAccessToken' },
                MissingAuthorizationHeader: {
                  $ref: '#/components/examples/MissingAuthorizationHeader',
                },
                MalformedAuthorizationHeader: {
                  $ref: '#/components/examples/MalformedAuthorizationHeader',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Unauthorized',
          'x-http-status-code': 401,
        },
        '402': {
          content: {
            'application/json': {
              examples: {
                user_payment_required: { $ref: '#/components/examples/UserPaymentRequiredError' },
                app_payment_required: { $ref: '#/components/examples/AppPaymentRequiredError' },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Payment Required',
          'x-http-status-code': 402,
        },
        '403': {
          content: {
            'application/json': {
              examples: {
                design_generation_generation_not_available_v2: {
                  $ref: '#/components/examples/DesignGenerationNotAvailableErrorV2',
                },
                design_generation_attachment_forbidden_v2: {
                  $ref: '#/components/examples/DesignGenerationInputForbiddenErrorV2',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                design_generation_attachment_not_found_v2: {
                  $ref: '#/components/examples/DesignGenerationInputNotFoundErrorV2',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Not Found',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Error Response',
        },
      },
      security: [
        { oauthClientCredentials: ['service:design:content:write'] },
        { oauthAuthCode: ['design:content:write'] },
      ],
      tags: ['design_generation'],
    }),
    validator('json', Schema.toStandardSchemaV1(CreateDesignGenerationJobRequestV2Schema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/generations/:jobId',
    describeRoute({
      description:
        "<Warning>\n\nThis API is currently provided as a preview. Be aware of the following:\n\n- There might be unannounced breaking changes.\n- Any breaking changes to preview APIs won't produce a new [API version](https://www.canva.dev/docs/apps/rest-apis/versions/).\n- Public integrations that use preview APIs will not pass the review process, and can't be made available to all Canva users.\n\n</Warning>\n\nGets the status and result of a design generation job created using the [Create design generation job API](https://www.canva.dev/docs/apps/rest-apis/reference/generations/create-design-generation-job/).\n\nYou might need to make multiple requests until the job has a `success` or `failed` status. For more information on the workflow for using asynchronous jobs, see [API requests and responses](https://www.canva.dev/docs/apps/rest-apis/requests-responses/#asynchronous-job-endpoints).\n\nOnly the user and integration that created the job can retrieve it, and the user must be in the same team. Jobs expire 24 hours after creation.\n\nPolling doesn't consume the user's [AI credit allowance](https://www.canva.com/help/ai-access/). Reaching the AI allowance limit after job creation doesn't prevent retrieving the result.\n\nRequires the `design_generation` capability.",
      operationId: 'getDesignGenerationJobV2',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                in_progress: {
                  $ref: '#/components/examples/InProgressDesignGenerationJobExampleV2',
                },
                success: { $ref: '#/components/examples/SuccessDesignGenerationJobExampleV2' },
                content_not_allowed: {
                  $ref: '#/components/examples/ContentNotAllowedDesignGenerationJobExampleV2',
                },
                failed: { $ref: '#/components/examples/FailedDesignGenerationJobExampleV2' },
              },
              schema: resolver(Schema.toStandardSchemaV1(GetDesignGenerationJobResponseV2Schema)),
            },
          },
          description: 'OK',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                design_generation_invalid_job_id_v2: {
                  $ref: '#/components/examples/InvalidDesignGenerationJobIdErrorV2',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              examples: {
                InvalidClientError: { $ref: '#/components/examples/InvalidClientError' },
                InvalidAccessToken: { $ref: '#/components/examples/InvalidAccessToken' },
                MissingClientCredentialsOrBodyAuthError: {
                  $ref: '#/components/examples/MissingClientCredentialsOrBodyAuthError',
                },
                MalformedAuthorizationHeaderComponents: {
                  $ref: '#/components/examples/MalformedAuthorizationHeaderComponents',
                },
                MalformedAuthorizationHeaderMode: {
                  $ref: '#/components/examples/MalformedAuthorizationHeaderMode',
                },
                TokenIntrospectionFailed: {
                  $ref: '#/components/examples/TokenIntrospectionFailed',
                },
                RevokedAccessToken: { $ref: '#/components/examples/RevokedAccessToken' },
                MissingAuthorizationHeader: {
                  $ref: '#/components/examples/MissingAuthorizationHeader',
                },
                MalformedAuthorizationHeader: {
                  $ref: '#/components/examples/MalformedAuthorizationHeader',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Unauthorized',
          'x-http-status-code': 401,
        },
        '403': {
          content: {
            'application/json': {
              examples: {
                design_generation_generation_not_available_v2: {
                  $ref: '#/components/examples/DesignGenerationNotAvailableErrorV2',
                },
                design_generation_job_forbidden_v2: {
                  $ref: '#/components/examples/DesignGenerationJobForbiddenErrorV2',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                design_generation_job_not_found_v2: {
                  $ref: '#/components/examples/DesignGenerationJobNotFoundErrorV2',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Not Found',
        },
        '429': {
          content: {
            'application/json': {
              examples: {
                TooManyRequestsError: { $ref: '#/components/examples/TooManyRequestsError' },
                ThrottledTooManyRequests: {
                  $ref: '#/components/examples/ThrottledTooManyRequests',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Too Many Requests',
          'x-http-status-code': 429,
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Error Response',
        },
      },
      security: [
        { oauthClientCredentials: ['service:design:content:write'] },
        { oauthAuthCode: ['design:content:write'] },
      ],
      tags: ['design_generation'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          jobId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)).annotate({
            jsonSchemaExamples: ['f81b26fd-a33d-4c2d-9e8c-4a7aca798b17'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/imports',
    describeRoute({
      description:
        'Starts a new [asynchronous job](https://www.canva.dev/docs/apps/rest-apis/requests-responses/#asynchronous-job-endpoints) to import an external file as a new design in Canva.\n\nThe request format for this endpoint has an `application/octet-stream` body of bytes,\nand the information about the import is provided using an `Import-Metadata` header.\n\nSupported file types for imports are listed in [Design imports overview](https://www.canva.dev/docs/apps/rest-apis/reference/design-imports/#supported-file-types).\n\n<Note>\n\nFor more information on the workflow for using asynchronous jobs, see [API requests and responses](https://www.canva.dev/docs/apps/rest-apis/requests-responses/#asynchronous-job-endpoints). You can check the status and get the results of design import jobs created with this API using the [Get design import job API](https://www.canva.dev/docs/apps/rest-apis/reference/design-imports/get-design-import-job/).\n\n</Note>',
      operationId: 'createDesignImportJob',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                in_progress: { $ref: '#/components/examples/InProgressDesignImportJobExample' },
                success: { $ref: '#/components/examples/SuccessDesignImportJobExample' },
                failed: { $ref: '#/components/examples/FailedDesignImportJobExample' },
              },
              schema: resolver(Schema.toStandardSchemaV1(CreateDesignImportJobResponseSchema)),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Error Response',
        },
      },
      security: [
        { oauthClientCredentials: ['service:design:content:write'] },
        { oauthAuthCode: ['design:content:write'] },
      ],
      tags: ['design_import'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/imports/:jobId',
    describeRoute({
      description:
        'Gets the result of a design import job created using the [Create design import job API](https://www.canva.dev/docs/apps/rest-apis/reference/design-imports/create-design-import-job/).\n\nYou might need to make multiple requests to this endpoint until you get a `success` or `failed` status. For more information on the workflow for using asynchronous jobs, see [API requests and responses](https://www.canva.dev/docs/apps/rest-apis/requests-responses/#asynchronous-job-endpoints).',
      operationId: 'getDesignImportJob',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                in_progress: { $ref: '#/components/examples/InProgressDesignImportJobExample' },
                success: { $ref: '#/components/examples/SuccessDesignImportJobExample' },
                failed: { $ref: '#/components/examples/FailedDesignImportJobExample' },
              },
              schema: resolver(Schema.toStandardSchemaV1(GetDesignImportJobResponseSchema)),
            },
          },
          description: 'OK',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                job_id_invalid: { $ref: '#/components/examples/JobIdInvalidError' },
                job_not_created_via_connect_api: {
                  $ref: '#/components/examples/JobNotCreatedViaConnectApiError',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Bad Request',
        },
        '403': {
          content: {
            'application/json': {
              examples: {
                design_import_job_not_creator: {
                  $ref: '#/components/examples/DesignImportJobNotCreatorError',
                },
                get_job_status_not_allowed: {
                  $ref: '#/components/examples/GetJobStatusNotAllowedError',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                job_id_not_found: { $ref: '#/components/examples/JobIdNotFoundError' },
                job_not_found: { $ref: '#/components/examples/JobNotFoundError' },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Not Found',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Error Response',
        },
      },
      security: [
        { oauthClientCredentials: ['service:design:content:write'] },
        { oauthAuthCode: ['design:content:write'] },
      ],
      tags: ['design_import'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ jobId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/url-imports',
    describeRoute({
      description:
        'Starts a new [asynchronous job](https://www.canva.dev/docs/apps/rest-apis/requests-responses/#asynchronous-job-endpoints) to import an external file from a URL as a new design in Canva.\n\nSupported file types for imports are listed in [Design imports overview](https://www.canva.dev/docs/apps/rest-apis/reference/design-imports/#supported-file-types).\n\n<Note>\n\nFor more information on the workflow for using asynchronous jobs, see [API requests and responses](https://www.canva.dev/docs/apps/rest-apis/requests-responses/#asynchronous-job-endpoints). You can check the status and get the results of design import jobs created with this API using the [Get URL import job API](https://www.canva.dev/docs/apps/rest-apis/reference/design-imports/get-url-import-job/).\n\n</Note>',
      operationId: 'createUrlImportJob',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                in_progress: { $ref: '#/components/examples/InProgressDesignImportJobExample' },
                success: { $ref: '#/components/examples/SuccessDesignImportJobExample' },
                failed: { $ref: '#/components/examples/FailedDesignImportJobExample' },
              },
              schema: resolver(Schema.toStandardSchemaV1(CreateUrlImportJobResponseSchema)),
            },
          },
          description: 'OK',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                design_import_already_in_progress: {
                  $ref: '#/components/examples/DesignImportAlreadyInProgressError',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Bad Request',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                job_with_id_not_found: { $ref: '#/components/examples/JobWithIdNotFoundError' },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Not Found',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Error Response',
        },
      },
      security: [
        { oauthClientCredentials: ['service:design:content:write'] },
        { oauthAuthCode: ['design:content:write'] },
      ],
      tags: ['design_import'],
    }),
    validator('json', Schema.toStandardSchemaV1(CreateUrlImportJobRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/url-imports/:jobId',
    describeRoute({
      description:
        'Gets the result of a URL import job created using the [Create URL import job API](https://www.canva.dev/docs/apps/rest-apis/reference/design-imports/create-url-import-job/).\n\nYou might need to make multiple requests to this endpoint until you get a `success` or `failed` status. For more information on the workflow for using asynchronous jobs, see [API requests and responses](https://www.canva.dev/docs/apps/rest-apis/requests-responses/#asynchronous-job-endpoints).',
      operationId: 'getUrlImportJob',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                in_progress: { $ref: '#/components/examples/InProgressDesignImportJobExample' },
                success: { $ref: '#/components/examples/SuccessDesignImportJobExample' },
                failed: { $ref: '#/components/examples/FailedDesignImportJobExample' },
              },
              schema: resolver(Schema.toStandardSchemaV1(GetUrlImportJobResponseSchema)),
            },
          },
          description: 'OK',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                job_not_created_via_connect_api: {
                  $ref: '#/components/examples/JobNotCreatedViaConnectApiError',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Bad Request',
        },
        '403': {
          content: {
            'application/json': {
              examples: {
                get_job_status_not_allowed: {
                  $ref: '#/components/examples/GetJobStatusNotAllowedError',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              examples: { job_not_found: { $ref: '#/components/examples/JobNotFoundError' } },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Not Found',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Error Response',
        },
      },
      security: [
        { oauthClientCredentials: ['service:design:content:write'] },
        { oauthAuthCode: ['design:content:write'] },
      ],
      tags: ['design_import'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ jobId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/image-to-design-imports',
    describeRoute({
      description:
        "<Warning>\n\nThis API is currently provided as a preview. Be aware of the following:\n\n- There might be unannounced breaking changes.\n- Any breaking changes to preview APIs won't produce a new [API version](https://www.canva.dev/docs/apps/rest-apis/versions/).\n- Public integrations that use preview APIs will not pass the review process, and can't be made available to all Canva users.\n\n</Warning>\n\nStarts a new [asynchronous job](https://www.canva.dev/docs/apps/rest-apis/requests-responses/#asynchronous-job-endpoints) to convert an image into an editable design in Canva, using [Magic Layers](https://www.canva.com/magic-layers/). Elements in the image become separate editable layers in the resulting design.\n\nProvide the image as an asset that is already in the user's Canva account.\n\nThe image must be a standard photo or graphic file, such as a PNG or JPEG. Vector-based formats such as SVG, EPS, or AI files, are not supported. Video assets are not supported.\n\nThis conversion is designed for flat, non-photographic images such as posters, flyers, banners, and social graphics.\n\nStarting a job consumes the user's [AI credit allowance](https://www.canva.com/help/ai-access/). If the user has reached their AI allowance limit, the request returns a `402` error with the `credit_quota_exceeded` code. Polling for the result of a job using the [Get image-to-design import job API](https://www.canva.dev/docs/apps/rest-apis/reference/design-imports/get-image-to-design-import-job/) doesn't consume any of the allowance.\n\nUse this API when the user wants to edit the contents of the image, such as changing its text, colors, or individual elements. If you only need to place the image into a design as a single flat image, use the [Create design API](https://www.canva.dev/docs/apps/rest-apis/reference/designs/create-design/) with an `asset_id` instead. The Create design API doesn't consume AI credits.\n\n<Note>\n\nFor more information on the workflow for using asynchronous jobs, see [API requests and responses](https://www.canva.dev/docs/apps/rest-apis/requests-responses/#asynchronous-job-endpoints). You can check the status and get the results of image-to-design import jobs created with this API using the [Get image-to-design import job API](https://www.canva.dev/docs/apps/rest-apis/reference/design-imports/get-image-to-design-import-job/).\n\n</Note>",
      operationId: 'createImageToDesignImportJob',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                in_progress: {
                  $ref: '#/components/examples/InProgressImageToDesignImportJobExample',
                },
                success: { $ref: '#/components/examples/SuccessImageToDesignImportJobExample' },
                failed: { $ref: '#/components/examples/FailedImageToDesignImportJobExample' },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(CreateImageToDesignImportJobResponseSchema),
              ),
            },
          },
          description: 'OK',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                unsupported_asset: { $ref: '#/components/examples/UnsupportedAssetError' },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Bad Request',
        },
        '402': {
          content: {
            'application/json': {
              examples: {
                user_payment_required: { $ref: '#/components/examples/UserPaymentRequiredError' },
                app_payment_required: { $ref: '#/components/examples/AppPaymentRequiredError' },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Payment Required',
          'x-http-status-code': 402,
        },
        '403': {
          content: {
            'application/json': {
              examples: {
                asset_access_not_allowed: {
                  $ref: '#/components/examples/AssetAccessNotAllowedError',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              examples: { asset_not_found: { $ref: '#/components/examples/AssetNotFoundError' } },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Not Found',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Error Response',
        },
      },
      security: [
        { oauthClientCredentials: ['service:design:content:write'] },
        { oauthAuthCode: ['design:content:write'] },
      ],
      tags: ['design_import'],
    }),
    validator('json', Schema.toStandardSchemaV1(CreateImageToDesignImportJobRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/image-to-design-imports/:jobId',
    describeRoute({
      description:
        "<Warning>\n\nThis API is currently provided as a preview. Be aware of the following:\n\n- There might be unannounced breaking changes.\n- Any breaking changes to preview APIs won't produce a new [API version](https://www.canva.dev/docs/apps/rest-apis/versions/).\n- Public integrations that use preview APIs will not pass the review process, and can't be made available to all Canva users.\n\n</Warning>\n\nGets the result of an image-to-design import job created using the [Create image-to-design import job API](https://www.canva.dev/docs/apps/rest-apis/reference/design-imports/create-image-to-design-import-job/).\n\nYou might need to make multiple requests to this endpoint until you get a `success` or `failed` status. For more information on the workflow for using asynchronous jobs, see [API requests and responses](https://www.canva.dev/docs/apps/rest-apis/requests-responses/#asynchronous-job-endpoints).",
      operationId: 'getImageToDesignImportJob',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                in_progress: {
                  $ref: '#/components/examples/InProgressImageToDesignImportJobExample',
                },
                success: { $ref: '#/components/examples/SuccessImageToDesignImportJobExample' },
                failed: { $ref: '#/components/examples/FailedImageToDesignImportJobExample' },
              },
              schema: resolver(Schema.toStandardSchemaV1(GetImageToDesignImportJobResponseSchema)),
            },
          },
          description: 'OK',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                job_id_format_invalid: { $ref: '#/components/examples/BadRequestFieldError' },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Bad Request',
        },
        '403': {
          content: {
            'application/json': {
              examples: { job_not_creator: { $ref: '#/components/examples/JobNotCreatorError' } },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              examples: { job_id_not_found: { $ref: '#/components/examples/JobIdNotFoundError' } },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Not Found',
        },
        '429': {
          content: {
            'application/json': {
              examples: {
                design_creation_throttled: {
                  $ref: '#/components/examples/DesignCreationThrottledError',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Too Many Requests',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Error Response',
        },
      },
      security: [
        { oauthClientCredentials: ['service:design:content:write'] },
        { oauthAuthCode: ['design:content:write'] },
      ],
      tags: ['design_import'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ jobId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/exports',
    describeRoute({
      description:
        'Starts a new [asynchronous job](https://www.canva.dev/docs/apps/rest-apis/requests-responses/#asynchronous-job-endpoints) to export a file from Canva. Once the exported file is generated, you can download\nit using the URL(s) provided. The download URLs are only valid for 24 hours.\n\nThe request requires the design ID and the exported file format type.\n\nSupported file formats (and export file type values): JPG (`jpg`), PNG (`png`), GIF (`gif`), Microsoft PowerPoint (`pptx`), MP4 (`mp4`), PDF (`pdf`), CSV (`csv`), HTML bundle (`html_bundle`), and standalone HTML (`html_standalone`).\n\n<Note>\n\nThis endpoint has the following additional rate limits:\n\n  - **App throttle:** Each app can export a maximum of 750 times per 5-minute window, and 5,000 times per 24-hour window.\n  - **Document throttle:** Each document can be exported a maximum of 75 times per 5-minute window.\n  - **User throttle:** Each user can export a maximum of 75 times per 5-minute window, and 500 times per 24-hour window.\n\n</Note>\n<Note>\n\nFor more information on the workflow for using asynchronous jobs, see [API requests and responses](https://www.canva.dev/docs/apps/rest-apis/requests-responses/#asynchronous-job-endpoints). You can check the status and get the results of export jobs created with this API using the [Get design export job API](https://www.canva.dev/docs/apps/rest-apis/reference/exports/get-design-export-job/).\n\n</Note>',
      operationId: 'createDesignExportJob',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                in_progress: { $ref: '#/components/examples/InProgressExportJobExample' },
                success: { $ref: '#/components/examples/SuccessExportJobExample' },
                failed: { $ref: '#/components/examples/FailedExportJobExample' },
              },
              schema: resolver(Schema.toStandardSchemaV1(CreateDesignExportJobResponseSchema)),
            },
          },
          description: 'OK',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                export_invalid_design_id: {
                  $ref: '#/components/examples/ExportInvalidDesignIdError',
                },
                export_design_type_not_supported: {
                  $ref: '#/components/examples/UnsupportedDesignType',
                },
                export_format_not_supported: {
                  $ref: '#/components/examples/UnsupportedFormatError',
                },
                invalid_page_range: { $ref: '#/components/examples/InvalidPageRangeError' },
                transparent_background_not_allowed: {
                  $ref: '#/components/examples/TransparentBackgroundNotAllowedError',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Bad Request',
          'x-http-status-code': 400,
        },
        '403': {
          content: {
            'application/json': {
              examples: {
                design_permission_denied: {
                  $ref: '#/components/examples/DesignPermissionDeniedError',
                },
                license_required: { $ref: '#/components/examples/LicenseRequiredError' },
                svg_export_unavailable: { $ref: '#/components/examples/SvgExportUnavailableError' },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Forbidden',
          'x-http-status-code': 403,
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                export_design_not_found: {
                  $ref: '#/components/examples/ExportDesignNotFoundError',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Not Found',
          'x-http-status-code': 404,
        },
        '429': {
          content: {
            'application/json': {
              examples: {
                client_throttle: { $ref: '#/components/examples/ClientThrottleError' },
                client_daily_throttle: { $ref: '#/components/examples/ClientDailyThrottleError' },
                user_throttle: { $ref: '#/components/examples/UserThrottleError' },
                user_daily_throttle: { $ref: '#/components/examples/UserDailyThrottleError' },
                design_throttle: { $ref: '#/components/examples/DesignThrottleError' },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Too Many Requests',
          'x-http-status-code': 429,
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Error Response',
        },
      },
      security: [
        { oauthClientCredentials: ['service:design:content:read'] },
        { oauthAuthCode: ['design:content:read'] },
      ],
      tags: ['export'],
    }),
    validator('json', Schema.toStandardSchemaV1(CreateDesignExportJobRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/print-partner/exports',
    describeRoute({
      description:
        "<Warning>\n\nThis API is currently provided as a preview. Be aware of the following:\n\n- There might be unannounced breaking changes.\n- Any breaking changes to preview APIs won't produce a new [API version](https://www.canva.dev/docs/apps/rest-apis/versions/).\n- Public apps that use preview APIs will not pass the review process, and can't be made available to all Canva users.\n\n</Warning>\n\nAVAILABILITY: This API is only available to Print Partners.\n\nStarts a new [asynchronous job](https://www.canva.dev/docs/apps/rest-apis/requests-responses/#asynchronous-job-endpoints) to export a Print Partner file from Canva. Once the exported file is generated, you can download\nit using the URL(s) provided. The download URLs are only valid for 24 hours.\nThe request requires the design ID and exports a file as a print-quality PDF.\n\n<Note>\n\nThis endpoint has the following additional rate limits:\n\n  - **Integration throttle:** Each integration can export a maximum of 750 times per 5-minute window, and 5,000 times per 24-hour window.\n  - **Document throttle:** Each document can be exported a maximum of 75 times per 5-minute window.\n  - **User throttle:** Each user can export a maximum of 75 times per 5-minute window, and 500 times per 24-hour window.\n\n</Note>\n<Note>\nFor more information on the workflow for using asynchronous jobs, see [API requests and responses](https://www.canva.dev/docs/apps/rest-apis/requests-responses/#asynchronous-job-endpoints). You can check the status and get the results of export jobs created with this API using the [Get design export job API](https://www.canva.dev/docs/apps/rest-apis/reference/exports/get-design-export-job/).\n</Note>",
      operationId: 'createPrintPartnerDesignExportJob',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                in_progress: { $ref: '#/components/examples/InProgressExportJobExample' },
                success: { $ref: '#/components/examples/SuccessExportJobExample' },
                failed: { $ref: '#/components/examples/FailedExportJobExample' },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(CreatePrintPartnerDesignExportJobResponseSchema),
              ),
            },
          },
          description: 'OK',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                export_invalid_design_id: {
                  $ref: '#/components/examples/ExportInvalidDesignIdError',
                },
                export_design_type_not_supported: {
                  $ref: '#/components/examples/UnsupportedDesignType',
                },
                export_format_not_supported: {
                  $ref: '#/components/examples/UnsupportedFormatError',
                },
                invalid_page_range: { $ref: '#/components/examples/InvalidPageRangeError' },
                print_partner_unsupported_design_type: {
                  $ref: '#/components/examples/PrintPartnerUnsupportedDesignTypeError',
                },
                print_partner_unsupported_design: {
                  $ref: '#/components/examples/PrintPartnerUnsupportedDesignError',
                },
                export_scale_factor_outside_range: {
                  $ref: '#/components/examples/ExportScaleFactorOutsideRangeError',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Bad Request',
          'x-http-status-code': 400,
        },
        '403': {
          content: {
            'application/json': {
              examples: {
                print_partner_export_forbidden: {
                  $ref: '#/components/examples/PrintPartnerExportForbidden',
                },
                design_permission_denied: {
                  $ref: '#/components/examples/DesignPermissionDeniedError',
                },
                license_required: { $ref: '#/components/examples/LicenseRequiredError' },
                resource_unavailable: { $ref: '#/components/examples/ResourceUnavailableError' },
                embedded_media_error: { $ref: '#/components/examples/EmbeddedMediaError' },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Forbidden',
          'x-http-status-code': 403,
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                export_design_not_found: {
                  $ref: '#/components/examples/ExportDesignNotFoundError',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Not Found',
          'x-http-status-code': 404,
        },
        '429': {
          content: {
            'application/json': {
              examples: {
                client_throttle: { $ref: '#/components/examples/ClientThrottleError' },
                client_daily_throttle: { $ref: '#/components/examples/ClientDailyThrottleError' },
                user_throttle: { $ref: '#/components/examples/UserThrottleError' },
                user_daily_throttle: { $ref: '#/components/examples/UserDailyThrottleError' },
                design_throttle: { $ref: '#/components/examples/DesignThrottleError' },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Too Many Requests',
          'x-http-status-code': 429,
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Error Response',
        },
      },
      security: [{ oauthAuthCode: ['design:content:read'] }],
      tags: ['export'],
    }),
    validator('json', Schema.toStandardSchemaV1(CreatePrintPartnerDesignExportJobRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/exports/:exportId',
    describeRoute({
      description:
        'Gets the result of a design export job that was created using the [Create design export job API](https://www.canva.dev/docs/apps/rest-apis/reference/exports/create-design-export-job/).\n\nIf the job is successful, the response includes an array\nof download URLs. Depending on the design type and export format, there is a download URL for each page in the design. The download URLs are only valid for 24 hours.\n\nYou might need to make multiple requests to this endpoint until you get a `success` or `failed` status. For more information on the workflow for using asynchronous jobs, see [API requests and responses](https://www.canva.dev/docs/apps/rest-apis/requests-responses/#asynchronous-job-endpoints).',
      operationId: 'getDesignExportJob',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                in_progress: { $ref: '#/components/examples/InProgressExportJobExample' },
                success: { $ref: '#/components/examples/SuccessExportJobExample' },
                failed: { $ref: '#/components/examples/FailedExportJobExample' },
              },
              schema: resolver(Schema.toStandardSchemaV1(GetDesignExportJobResponseSchema)),
            },
          },
          description: 'OK',
        },
        '403': {
          content: {
            'application/json': {
              examples: {
                export_job_permission_denied: {
                  $ref: '#/components/examples/ExportJobPermissionDeniedError',
                },
                export_job_result_permission_denied: {
                  $ref: '#/components/examples/ExportJobResultPermissionDeniedError',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                export_job_expired: { $ref: '#/components/examples/ExportJobExpiredError' },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Not Found',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Error Response',
        },
      },
      security: [
        { oauthClientCredentials: ['service:design:content:read'] },
        { oauthAuthCode: ['design:content:read'] },
      ],
      tags: ['export'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ exportId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/folders/:folderId',
    describeRoute({
      description: "Gets the name and other details of a folder using a folder's `folderID`.",
      operationId: 'getFolder',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetFolderResponseSchema)),
            },
          },
          description: 'OK',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                invalid_folder_id: { $ref: '#/components/examples/InvalidFolderIdError' },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Bad Request',
        },
        '403': {
          content: {
            'application/json': {
              examples: {
                folder_access_not_allowed: {
                  $ref: '#/components/examples/FolderAccessNotAllowedError',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              examples: { folder_not_found: { $ref: '#/components/examples/FolderNotFoundError' } },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Not Found',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Error Response',
        },
      },
      security: [{ oauthAuthCode: ['folder:read'] }],
      tags: ['folder'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ folderId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/folders/:folderId',
    describeRoute({
      description:
        "Deletes a folder with the specified `folderID`.\nDeleting a folder moves the user's content in the folder to the\n[Trash](https://www.canva.com/help/deleted-designs/) and content owned by\nother users is moved to the top level of the owner's\n[projects](https://www.canva.com/help/find-designs-and-folders/).",
      operationId: 'deleteFolder',
      responses: {
        '204': { description: 'OK' },
        '400': {
          content: {
            'application/json': {
              examples: {
                invalid_folder_id: { $ref: '#/components/examples/InvalidFolderIdError' },
                root_folder_not_supported: {
                  $ref: '#/components/examples/RootFolderNotSupportedError',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Bad Request',
        },
        '403': {
          content: {
            'application/json': {
              examples: {
                folder_access_not_allowed: {
                  $ref: '#/components/examples/FolderAccessNotAllowedError',
                },
                uploads_folder_not_allowed: {
                  $ref: '#/components/examples/UploadsFolderNotAllowedError',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              examples: { folder_not_found: { $ref: '#/components/examples/FolderNotFoundError' } },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Not Found',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Error Response',
        },
      },
      security: [{ oauthAuthCode: ['folder:write'] }],
      tags: ['folder'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ folderId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/folders/:folderId',
    describeRoute({
      description:
        "Updates a folder's details using its `folderID`.\nCurrently, you can only update a folder's name.",
      operationId: 'updateFolder',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UpdateFolderResponseSchema)),
            },
          },
          description: 'OK',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                invalid_request_parameters: {
                  $ref: '#/components/examples/FolderInvalidRequestParametersError',
                },
                root_folder_not_supported: {
                  $ref: '#/components/examples/RootFolderNotSupportedError',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Bad Request',
        },
        '403': {
          content: {
            'application/json': {
              examples: {
                folder_access_not_allowed: {
                  $ref: '#/components/examples/FolderAccessNotAllowedError',
                },
                uploads_folder_not_allowed: {
                  $ref: '#/components/examples/UploadsFolderNotAllowedError',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              examples: { folder_not_found: { $ref: '#/components/examples/FolderNotFoundError' } },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Not Found',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Error Response',
        },
      },
      security: [{ oauthAuthCode: ['folder:write'] }],
      tags: ['folder'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ folderId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(UpdateFolderRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/folders/:folderId/items',
    describeRoute({
      description:
        "Lists the items in a folder, including each item's `type`.\n\nFolders can contain:\n\n- Other folders.\n- Designs, such as Instagram posts, Presentations, and Documents ([Canva Docs](https://www.canva.com/create/documents/)).\n- Image assets.\n- Brand templates. To include `brand_template` items in the response, you must explicitly specify it in the `item_types` parameter.\n\n  AVAILABILITY: Brand template items are only returned for users on a Canva plan with access to brand templates (such as Canva Pro, Canva Teams, or Canva Enterprise). For more information, see [Brand templates](https://www.canva.dev/docs/apps/rest-apis/reference/brand-templates/).\n\nCurrently, video assets are not returned in the response.",
      operationId: 'listFolderItems',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListFolderItemsResponseSchema)),
            },
          },
          description: 'OK',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                list_items_invalid_continuation: {
                  $ref: '#/components/examples/ListItemsInvalidContinuationError',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Bad Request',
        },
        '403': {
          content: {
            'application/json': {
              examples: {
                folder_access_not_allowed: {
                  $ref: '#/components/examples/FolderAccessNotAllowedError',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              examples: { folder_not_found: { $ref: '#/components/examples/FolderNotFoundError' } },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Not Found',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Error Response',
        },
      },
      security: [{ oauthAuthCode: ['folder:read'] }],
      tags: ['folder'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ folderId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)) }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          continuation: Schema.optionalKey(Schema.String),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(50)))
            .annotate({ description: 'The number of folder items to return.' }),
          item_types: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(FolderItemTypeSchema)),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(['design', 'folder', 'image']))),
          sort_by: Schema.Literals([
            'created_ascending',
            'created_descending',
            'modified_ascending',
            'modified_descending',
            'title_ascending',
            'title_descending',
          ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('modified_descending'))),
          pin_status: Schema.Literals(['any', 'pinned'])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('any')))
            .annotate({ description: 'Filter folder items by their pinned status.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/folders/move',
    describeRoute({
      description:
        'Moves an item to another folder. You must specify the folder ID of the destination folder, as well as the ID of the item you want to move.\n\nNOTE: In some situations, a single item can exist in multiple folders. If you attempt to move an item that exists in multiple folders, the API returns an `item_in_multiple_folders` error. In this case, you must use the Canva UI to move the item to another folder.',
      operationId: 'moveFolderItem',
      responses: {
        '204': { description: 'OK' },
        '400': {
          content: {
            'application/json': {
              examples: {
                invalid_folder_id: { $ref: '#/components/examples/InvalidFolderIdError' },
                invalid_item_id: { $ref: '#/components/examples/InvalidItemIdError' },
                target_folder_size_limit_reached: {
                  $ref: '#/components/examples/TargetFolderSizeLimitReachedError',
                },
                item_in_multiple_folders: {
                  $ref: '#/components/examples/ItemInMultipleFoldersError',
                },
                to_folder_same_as_item: { $ref: '#/components/examples/ToFolderSameAsItemError' },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Bad Request',
        },
        '403': {
          content: {
            'application/json': {
              examples: {
                folder_access_not_allowed: {
                  $ref: '#/components/examples/FolderAccessNotAllowedError',
                },
                move_uploads_folder_not_allowed: {
                  $ref: '#/components/examples/MoveUploadsFolderNotAllowedError',
                },
                shared_design_not_allowed_in_root: {
                  $ref: '#/components/examples/SharedDesignNotAllowedInRootError',
                },
                folder_item_access_not_allowed: {
                  $ref: '#/components/examples/FolderItemAccessNotAllowedError',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                folder_not_found: { $ref: '#/components/examples/FolderNotFoundError' },
                to_folder_not_found: { $ref: '#/components/examples/ToFolderNotFoundError' },
                folder_item_not_found: { $ref: '#/components/examples/FolderItemNotFoundError' },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Not Found',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Error Response',
        },
      },
      security: [
        { oauthClientCredentials: ['service:folder:write'] },
        { oauthAuthCode: ['folder:write'] },
      ],
      tags: ['folder'],
    }),
    validator('json', Schema.toStandardSchemaV1(MoveFolderItemRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/folders',
    describeRoute({
      description:
        "Creates a folder in one of the following locations:\n\n- The top level of a Canva user's [projects](https://www.canva.com/help/find-designs-and-folders/) (using the ID `root`),\n- The user's Uploads folder (using the ID `uploads`),\n- Another folder (using the parent folder's ID).\n\nWhen a folder is successfully created, the\nendpoint returns its folder ID, along with other information.",
      operationId: 'createFolder',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CreateFolderResponseSchema)),
            },
          },
          description: 'OK',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                invalid_request_parameters: {
                  $ref: '#/components/examples/FolderInvalidRequestParametersError',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Bad Request',
        },
        '403': {
          content: {
            'application/json': {
              examples: {
                folder_access_not_allowed: {
                  $ref: '#/components/examples/FolderAccessNotAllowedError',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                parent_folder_not_found: {
                  $ref: '#/components/examples/ParentFolderNotFoundError',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Not Found',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Error Response',
        },
      },
      security: [{ oauthAuthCode: ['folder:write'] }],
      tags: ['folder'],
    }),
    validator('json', Schema.toStandardSchemaV1(CreateFolderRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/image-generations',
    describeRoute({
      description:
        "<Warning>\n\nThis API is currently provided as a preview. Be aware of the following:\n\n- There might be unannounced breaking changes.\n- Any breaking changes to preview APIs won't produce a new [API version](https://www.canva.dev/docs/apps/rest-apis/versions/).\n- Public apps that use preview APIs will not pass the review process, and can't be made available to all Canva users.\n\n</Warning>\n\nStarts a new [asynchronous job](https://www.canva.dev/docs/apps/rest-apis/requests-responses/#asynchronous-job-endpoints) to generate an image from a plain-text prompt. When the image is generated, you can download it using the URL provided. The download URL is only valid for 24 hours.\n\nThe request requires a prompt and an idempotency key. Call this API with a user access token that has the `asset:write` scope.\n\nTo also save the generated image to the user's Canva account as an image asset, set `asset_upload` to `type: upload`. The job then returns the asset alongside the download URL. Saving the asset requires a user access token.\n\nStarting a job consumes the user's [AI credit allowance](https://www.canva.com/help/ai-access/). If the user has reached their AI allowance limit, the request returns a `402` error with the `credit_quota_exceeded` code.\n\n<Note>\n\nFor more information on the workflow for using asynchronous jobs, see [API requests and responses](https://www.canva.dev/docs/apps/rest-apis/requests-responses/#asynchronous-job-endpoints). You can check the status and get the results of image generation jobs created with this API using the [Get image generation job API](https://www.canva.dev/docs/apps/rest-apis/reference/generations/get-image-generation-job/).\n\n</Note>",
      operationId: 'createImageGenerationJob',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CreateImageGenerationJobResponseSchema)),
            },
          },
          description: 'OK',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                BadRequestFieldError: { $ref: '#/components/examples/BadRequestFieldError' },
                MissingRequiredHeaderError: {
                  $ref: '#/components/examples/MissingRequiredHeaderError',
                },
                MissingAccessTokenError: { $ref: '#/components/examples/MissingAccessTokenError' },
                MissingClientCredentialsError: {
                  $ref: '#/components/examples/MissingClientCredentialsError',
                },
                ContentTypeHeaderValueMissing: {
                  $ref: '#/components/examples/ContentTypeHeaderValueMissing',
                },
                ContentTypeHeaderValueInvalid: {
                  $ref: '#/components/examples/ContentTypeHeaderValueInvalid',
                },
                ValidatingClientFailed: { $ref: '#/components/examples/ValidatingClientFailed' },
                ValidatingClientFailedWithCode: {
                  $ref: '#/components/examples/ValidatingClientFailedWithCode',
                },
                ClientSecretInvalidError: {
                  $ref: '#/components/examples/ClientSecretInvalidError',
                },
                InvalidClientCredentialsValue: {
                  $ref: '#/components/examples/InvalidClientCredentialsValue',
                },
                InvalidClientCredentialsBase64Encoding: {
                  $ref: '#/components/examples/InvalidClientCredentialsBase64Encoding',
                },
                FailedToReadRequestBody: { $ref: '#/components/examples/FailedToReadRequestBody' },
                ExpectedIntegerQueryParam: {
                  $ref: '#/components/examples/ExpectedIntegerQueryParam',
                },
                ExpectedLongQueryParam: { $ref: '#/components/examples/ExpectedLongQueryParam' },
                ExpectedLongListQueryParam: {
                  $ref: '#/components/examples/ExpectedLongListQueryParam',
                },
                TooManyQueryParamValues: { $ref: '#/components/examples/TooManyQueryParamValues' },
                MissingRequiredQueryParam: {
                  $ref: '#/components/examples/MissingRequiredQueryParam',
                },
                ConfidentialClientCorsError: {
                  $ref: '#/components/examples/ConfidentialClientCorsError',
                },
                InvalidUriError: { $ref: '#/components/examples/InvalidUriError' },
                InvalidOriginError: { $ref: '#/components/examples/InvalidOriginError' },
                InvalidIdsError: { $ref: '#/components/examples/InvalidIdsError' },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Bad Request',
          'x-http-status-code': 400,
        },
        '401': {
          content: {
            'application/json': {
              examples: {
                InvalidClientError: { $ref: '#/components/examples/InvalidClientError' },
                InvalidAccessToken: { $ref: '#/components/examples/InvalidAccessToken' },
                MissingClientCredentialsOrBodyAuthError: {
                  $ref: '#/components/examples/MissingClientCredentialsOrBodyAuthError',
                },
                MalformedAuthorizationHeaderComponents: {
                  $ref: '#/components/examples/MalformedAuthorizationHeaderComponents',
                },
                MalformedAuthorizationHeaderMode: {
                  $ref: '#/components/examples/MalformedAuthorizationHeaderMode',
                },
                TokenIntrospectionFailed: {
                  $ref: '#/components/examples/TokenIntrospectionFailed',
                },
                RevokedAccessToken: { $ref: '#/components/examples/RevokedAccessToken' },
                MissingAuthorizationHeader: {
                  $ref: '#/components/examples/MissingAuthorizationHeader',
                },
                MalformedAuthorizationHeader: {
                  $ref: '#/components/examples/MalformedAuthorizationHeader',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Unauthorized',
          'x-http-status-code': 401,
        },
        '402': {
          content: {
            'application/json': {
              examples: {
                user_payment_required: { $ref: '#/components/examples/UserPaymentRequiredError' },
                app_payment_required: { $ref: '#/components/examples/AppPaymentRequiredError' },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Payment Required',
          'x-http-status-code': 402,
        },
        '403': {
          content: {
            'application/json': {
              examples: {
                image_generation_not_enabled: {
                  $ref: '#/components/examples/ImageGenerationNotEnabledError',
                },
                missing_scope: { $ref: '#/components/examples/MissingScopeError' },
                user_role_required: { $ref: '#/components/examples/UserRoleRequiredError' },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Forbidden',
        },
        '429': {
          content: {
            'application/json': {
              examples: {
                model_capacity_reached: { $ref: '#/components/examples/ModelCapacityReached' },
                too_many_requests: { $ref: '#/components/examples/TooManyRequestsError' },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Too Many Requests',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Error Response',
        },
      },
      security: [
        { oauthClientCredentials: ['service:asset:write'] },
        { oauthAuthCode: ['asset:write'] },
      ],
      tags: ['image_generation'],
    }),
    validator('json', Schema.toStandardSchemaV1(CreateImageGenerationJobRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/image-generations/:jobId',
    describeRoute({
      description:
        "<Warning>\n\nThis API is currently provided as a preview. Be aware of the following:\n\n- There might be unannounced breaking changes.\n- Any breaking changes to preview APIs won't produce a new [API version](https://www.canva.dev/docs/apps/rest-apis/versions/).\n- Public apps that use preview APIs will not pass the review process, and can't be made available to all Canva users.\n\n</Warning>\n\nGets the result of an image generation job that was created using the [Create image generation job API](https://www.canva.dev/docs/apps/rest-apis/reference/generations/create-image-generation-job/). Only the app and user that created the job can get it.\n\nIf the job is successful, the job's `result` contains a download URL for the generated image. The download URL is only valid for 24 hours. If the job was created with `asset_upload` set to `type: upload`, the `result` also contains the image asset that the image was saved as. These jobs stay `in_progress` until the asset has finished importing, so the returned asset is ready to use.\n\nYou might need to make multiple requests to this endpoint until you get a `success` or `failed` status. For more information on the workflow for using asynchronous jobs, see [API requests and responses](https://www.canva.dev/docs/apps/rest-apis/requests-responses/#asynchronous-job-endpoints).",
      operationId: 'getImageGenerationJob',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetImageGenerationJobResponseSchema)),
            },
          },
          description: 'OK',
        },
        '401': {
          content: {
            'application/json': {
              examples: {
                InvalidClientError: { $ref: '#/components/examples/InvalidClientError' },
                InvalidAccessToken: { $ref: '#/components/examples/InvalidAccessToken' },
                MissingClientCredentialsOrBodyAuthError: {
                  $ref: '#/components/examples/MissingClientCredentialsOrBodyAuthError',
                },
                MalformedAuthorizationHeaderComponents: {
                  $ref: '#/components/examples/MalformedAuthorizationHeaderComponents',
                },
                MalformedAuthorizationHeaderMode: {
                  $ref: '#/components/examples/MalformedAuthorizationHeaderMode',
                },
                TokenIntrospectionFailed: {
                  $ref: '#/components/examples/TokenIntrospectionFailed',
                },
                RevokedAccessToken: { $ref: '#/components/examples/RevokedAccessToken' },
                MissingAuthorizationHeader: {
                  $ref: '#/components/examples/MissingAuthorizationHeader',
                },
                MalformedAuthorizationHeader: {
                  $ref: '#/components/examples/MalformedAuthorizationHeader',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Unauthorized',
          'x-http-status-code': 401,
        },
        '403': {
          content: {
            'application/json': {
              examples: {
                MissingScopeError: { $ref: '#/components/examples/MissingScopeError' },
                UserRoleRequiredError: { $ref: '#/components/examples/UserRoleRequiredError' },
                IntegrationAccessDeniedError: {
                  $ref: '#/components/examples/IntegrationAccessDeniedError',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Forbidden',
          'x-http-status-code': 403,
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                image_generation_job_not_found: {
                  $ref: '#/components/examples/ImageGenerationJobNotFoundError',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Not Found',
        },
        '429': {
          content: {
            'application/json': {
              examples: {
                TooManyRequestsError: { $ref: '#/components/examples/TooManyRequestsError' },
                ThrottledTooManyRequests: {
                  $ref: '#/components/examples/ThrottledTooManyRequests',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Too Many Requests',
          'x-http-status-code': 429,
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Error Response',
        },
      },
      security: [
        { oauthClientCredentials: ['service:asset:write'] },
        { oauthAuthCode: ['asset:write'] },
      ],
      tags: ['image_generation'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ jobId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/image-transformations',
    describeRoute({
      description:
        "<Warning>\n\nThis API is currently provided as a preview. Be aware of the following:\n\n- There might be unannounced breaking changes.\n- Any breaking changes to preview APIs won't produce a new [API version](https://www.canva.dev/docs/apps/rest-apis/versions/).\n- Public apps that use preview APIs will not pass the review process, and can't be made available to all Canva users.\n\n</Warning>\n\nStarts a new [asynchronous job](https://www.canva.dev/docs/apps/rest-apis/requests-responses/#asynchronous-job-endpoints) to apply one or more transformations to an image asset. A successful job produces a single new image asset with all of the requested transformations applied. The source asset isn't modified, and intermediate results aren't returned.\n\nThe request requires the ID of the source asset and at least one transformation. The source asset must be an image asset, such as one created using the [Asset upload APIs](https://www.canva.dev/docs/apps/rest-apis/reference/assets/).\n\nTransformations are applied in the order provided, with each one stacked on the result of the previous one.\n\nStarting a job consumes the user's [AI credit allowance](https://www.canva.com/help/ai-access/). If the user has reached their AI allowance limit, the request returns a `402` error with the `credit_quota_exceeded` code. Polling for the result of a job using the [Get image transformation job API](https://www.canva.dev/docs/apps/rest-apis/reference/image-transformations/get-image-transformation-job/) doesn't consume any of the allowance.\n\n<Note>\n\nFor more information on the workflow for using asynchronous jobs, see [API requests and responses](https://www.canva.dev/docs/apps/rest-apis/requests-responses/#asynchronous-job-endpoints). You can check the status and get the results of image transformation jobs created with this API using the [Get image transformation job API](https://www.canva.dev/docs/apps/rest-apis/reference/image-transformations/get-image-transformation-job/).\n\n</Note>",
      operationId: 'createImageTransformationJob',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                in_progress: {
                  $ref: '#/components/examples/InProgressImageTransformationJobExample',
                },
                success: { $ref: '#/components/examples/SuccessImageTransformationJobExample' },
                failed: { $ref: '#/components/examples/FailedImageTransformationJobExample' },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(CreateImageTransformationJobResponseSchema),
              ),
            },
          },
          description: 'OK',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                bad_request_field: { $ref: '#/components/examples/BadRequestFieldError' },
                unsupported_content_type: {
                  $ref: '#/components/examples/UnsupportedAssetTypeError',
                },
                asset_not_ready: { $ref: '#/components/examples/AssetNotReadyError' },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              examples: {
                InvalidClientError: { $ref: '#/components/examples/InvalidClientError' },
                InvalidAccessToken: { $ref: '#/components/examples/InvalidAccessToken' },
                MissingClientCredentialsOrBodyAuthError: {
                  $ref: '#/components/examples/MissingClientCredentialsOrBodyAuthError',
                },
                MalformedAuthorizationHeaderComponents: {
                  $ref: '#/components/examples/MalformedAuthorizationHeaderComponents',
                },
                MalformedAuthorizationHeaderMode: {
                  $ref: '#/components/examples/MalformedAuthorizationHeaderMode',
                },
                TokenIntrospectionFailed: {
                  $ref: '#/components/examples/TokenIntrospectionFailed',
                },
                RevokedAccessToken: { $ref: '#/components/examples/RevokedAccessToken' },
                MissingAuthorizationHeader: {
                  $ref: '#/components/examples/MissingAuthorizationHeader',
                },
                MalformedAuthorizationHeader: {
                  $ref: '#/components/examples/MalformedAuthorizationHeader',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Unauthorized',
          'x-http-status-code': 401,
        },
        '402': {
          content: {
            'application/json': {
              examples: {
                user_payment_required: { $ref: '#/components/examples/UserPaymentRequiredError' },
                app_payment_required: { $ref: '#/components/examples/AppPaymentRequiredError' },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Payment Required',
          'x-http-status-code': 402,
        },
        '403': {
          content: {
            'application/json': {
              examples: {
                image_transformation_not_enabled: {
                  $ref: '#/components/examples/ImageTransformationNotEnabledError',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              examples: { asset_not_found: { $ref: '#/components/examples/AssetNotFoundError' } },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Not Found',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Error Response',
        },
      },
      security: [{ oauthAuthCode: ['asset:read', 'asset:write'] }],
      tags: ['image_transformation'],
    }),
    validator('json', Schema.toStandardSchemaV1(CreateImageTransformationJobRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/image-transformations/:jobId',
    describeRoute({
      description:
        "<Warning>\n\nThis API is currently provided as a preview. Be aware of the following:\n\n- There might be unannounced breaking changes.\n- Any breaking changes to preview APIs won't produce a new [API version](https://www.canva.dev/docs/apps/rest-apis/versions/).\n- Public apps that use preview APIs will not pass the review process, and can't be made available to all Canva users.\n\n</Warning>\n\nGets the result of an image transformation job that was created using the [Create image transformation job API](https://www.canva.dev/docs/apps/rest-apis/reference/image-transformations/create-image-transformation-job/).\n\nIf the job is successful, the job's `result` contains the new image asset produced by the transformations.\n\nYou might need to make multiple requests to this endpoint until you get a `success` or `failed` status. For more information on the workflow for using asynchronous jobs, see [API requests and responses](https://www.canva.dev/docs/apps/rest-apis/requests-responses/#asynchronous-job-endpoints).",
      operationId: 'getImageTransformationJob',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                in_progress: {
                  $ref: '#/components/examples/InProgressImageTransformationJobExample',
                },
                success: { $ref: '#/components/examples/SuccessImageTransformationJobExample' },
                failed: { $ref: '#/components/examples/FailedImageTransformationJobExample' },
              },
              schema: resolver(Schema.toStandardSchemaV1(GetImageTransformationJobResponseSchema)),
            },
          },
          description: 'OK',
        },
        '401': {
          content: {
            'application/json': {
              examples: {
                InvalidClientError: { $ref: '#/components/examples/InvalidClientError' },
                InvalidAccessToken: { $ref: '#/components/examples/InvalidAccessToken' },
                MissingClientCredentialsOrBodyAuthError: {
                  $ref: '#/components/examples/MissingClientCredentialsOrBodyAuthError',
                },
                MalformedAuthorizationHeaderComponents: {
                  $ref: '#/components/examples/MalformedAuthorizationHeaderComponents',
                },
                MalformedAuthorizationHeaderMode: {
                  $ref: '#/components/examples/MalformedAuthorizationHeaderMode',
                },
                TokenIntrospectionFailed: {
                  $ref: '#/components/examples/TokenIntrospectionFailed',
                },
                RevokedAccessToken: { $ref: '#/components/examples/RevokedAccessToken' },
                MissingAuthorizationHeader: {
                  $ref: '#/components/examples/MissingAuthorizationHeader',
                },
                MalformedAuthorizationHeader: {
                  $ref: '#/components/examples/MalformedAuthorizationHeader',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Unauthorized',
          'x-http-status-code': 401,
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                image_transformation_job_not_found: {
                  $ref: '#/components/examples/ImageTransformationJobNotFoundError',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Not Found',
        },
        '429': {
          content: {
            'application/json': {
              examples: {
                TooManyRequestsError: { $ref: '#/components/examples/TooManyRequestsError' },
                ThrottledTooManyRequests: {
                  $ref: '#/components/examples/ThrottledTooManyRequests',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Too Many Requests',
          'x-http-status-code': 429,
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Error Response',
        },
      },
      security: [{ oauthAuthCode: ['asset:read'] }],
      tags: ['image_transformation'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ jobId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/merges',
    describeRoute({
      description:
        "<Warning>\n\nThis API is currently provided as a preview. Be aware of the following:\n\n- There might be unannounced breaking changes.\n- Any breaking changes to preview APIs won't produce a new [API version](https://www.canva.dev/docs/apps/rest-apis/versions/).\n- Public apps that use preview APIs will not pass the review process, and can't be made available to all Canva users.\n\n</Warning>\n\nStarts a new [asynchronous job](https://www.canva.dev/docs/apps/rest-apis/requests-responses/#asynchronous-job-endpoints) to merge design pages by applying page operations (such as insert, move, or delete) to produce a new design or modify an existing one.\n\nWhen the job completes successfully, the job result includes metadata for the created or updated design.\n\n<Note>\n\nAt this stage, only a single operation per request is supported by default, and passing multiple operations will fail. Contact Canva to enable multi-operation mode for your app.\n\n</Note>\n\n<Note>\n\nFor more information on the workflow for using asynchronous jobs, see [API requests and responses](https://www.canva.dev/docs/apps/rest-apis/requests-responses/#asynchronous-job-endpoints). You can check the status and get the results of jobs created with this API using the [Get design merge job API](https://www.canva.dev/docs/apps/rest-apis/reference/merges/get-design-merge-job/).\n\n</Note>",
      operationId: 'createDesignMergeJob',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CreateDesignMergeJobResponseSchema)),
            },
          },
          description: 'OK',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                invalid_merge_job_type: { $ref: '#/components/examples/InvalidMergeJobTypeError' },
                invalid_operation: { $ref: '#/components/examples/InvalidOperationError' },
                invalid_page_number: { $ref: '#/components/examples/InvalidPageNumberError' },
                unsupported_page_type: { $ref: '#/components/examples/UnsupportedPageTypeError' },
                unsupported_document_type: {
                  $ref: '#/components/examples/UnsupportedDocumentTypeError',
                },
                operation_not_supported: {
                  $ref: '#/components/examples/OperationNotSupportedError',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Bad Request',
        },
        '402': {
          content: {
            'application/json': {
              examples: {
                user_payment_required: { $ref: '#/components/examples/UserPaymentRequiredError' },
                app_payment_required: { $ref: '#/components/examples/AppPaymentRequiredError' },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Payment Required',
          'x-http-status-code': 402,
        },
        '403': {
          content: {
            'application/json': {
              examples: {
                design_forbidden: { $ref: '#/components/examples/DesignForbiddenError' },
                unauthorized_private_resource: {
                  $ref: '#/components/examples/UnauthorizedPrivateResourceError',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                merge_design_not_found: { $ref: '#/components/examples/MergeDesignNotFoundError' },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Not Found',
        },
        '413': {
          content: {
            'application/json': {
              examples: {
                request_too_large: { $ref: '#/components/examples/RequestTooLargeError' },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Request Entity Too Large',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Error Response',
        },
      },
      security: [
        { oauthClientCredentials: ['service:design:content:write', 'service:design:meta:read'] },
        { oauthAuthCode: ['design:content:write', 'design:meta:read'] },
      ],
      tags: ['merge'],
    }),
    validator('json', Schema.toStandardSchemaV1(CreateDesignMergeJobRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/merges/:jobId',
    describeRoute({
      description:
        "<Warning>\n\nThis API is currently provided as a preview. Be aware of the following:\n\n- There might be unannounced breaking changes.\n- Any breaking changes to preview APIs won't produce a new [API version](https://www.canva.dev/docs/apps/rest-apis/versions/).\n- Public apps that use preview APIs will not pass the review process, and can't be made available to all Canva users.\n\n</Warning>\n\nGets the result of a design merge job that was created using the [Create design merge job API](https://www.canva.dev/docs/apps/rest-apis/reference/merges/create-design-merge-job/).\n\nIf the job is successful, the response includes the job status and a `result` object with metadata for the created or updated design.\n\nYou might need to make multiple requests to this endpoint until you get a `success` or `failed` status. For more information on the workflow for using asynchronous jobs, see [API requests and responses](https://www.canva.dev/docs/apps/rest-apis/requests-responses/#asynchronous-job-endpoints).",
      operationId: 'getDesignMergeJob',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetDesignMergeJobResponseSchema)),
            },
          },
          description: 'OK',
        },
        '403': {
          content: {
            'application/json': {
              examples: {
                merge_job_forbidden: { $ref: '#/components/examples/MergeJobForbiddenError' },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                merge_job_not_found: { $ref: '#/components/examples/MergeJobNotFoundError' },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Not Found',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Error Response',
        },
      },
      security: [
        { oauthClientCredentials: ['service:design:meta:read'] },
        { oauthAuthCode: ['design:meta:read'] },
      ],
      tags: ['merge'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          jobId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)).annotate({
            jsonSchemaExamples: ['a7by3wd-abc123'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/oauth/token',
    describeRoute({
      description:
        "This endpoint implements the OAuth 2.0 `token` endpoint. For more information, see [Authentication](https://www.canva.dev/docs/apps/rest-apis/authentication/).\n\nThe way you generate an access token depends on your app type:\n\n- **Public or private apps** act on behalf of a user, using the OAuth authorization code flow with Proof Key for Code Exchange (PKCE). To generate an access token, you provide either an authorization code or a refresh token. You must first [obtain user authorization and get an authorization code](https://www.canva.dev/docs/apps/rest-apis/authentication/#obtain-user-authorization).\n- **Service apps** act on behalf of the app itself, using the OAuth client credentials flow. To generate an access token, you authenticate with your app's client ID and client secret. No user authorization is required.\n\nAccess tokens may be up to 4 KB in size, and are only valid for a specified period of time. The expiry time (currently 4 hours) is shown in the endpoint response and is subject to change.\n\n**Endpoint authentication**\n\nRequests to this endpoint require authentication with your client ID and client secret, using _one_ of the following methods:\n\n- **Basic access authentication** (Recommended): For [basic access authentication](https://en.wikipedia.org/wiki/Basic_access_authentication), the `{credentials}` string must be a Base64 encoded value of `{client id}:{client secret}`.\n- **Body parameters**: Provide your app's credentials using the `client_id` and `client_secret` body parameters.\n\nThis endpoint can't be called from a user's web-browser client because it uses client authentication with client secrets. Requests must come from your app's backend, otherwise they'll be blocked by Canva's [Cross-Origin Resource Sharing (CORS)](https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS) policy.\n\n**Generate an access token using an authorization code**\n\nOnly public or private apps can use this grant type.\n\nTo generate an access token with an authorization code, you must:\n\n- Set `grant_type` to `authorization_code`.\n- Provide the `code_verifier` value that you generated when creating the user authorization URL.\n- Provide the authorization code you received after the user authorized the app.\n\n**Generate an access token using a refresh token**\n\nOnly public or private apps can use this grant type.\n\nUsing the `refresh_token` value from a previous user token request, you can get a new access token with the same or smaller scope as the previous one, but with a refreshed expiry time. You will also receive a new refresh token that you can use to refresh the access token again.\n\nTo refresh an existing access token, you must:\n\n- Set `grant_type` to `refresh_token`.\n- Provide the `refresh_token` from a previous token request.\n\n**Generate an access token using client credentials**\n\nOnly service apps can use this grant type. The access token acts on behalf of the app itself, so it can only use [scopes for service apps](https://www.canva.dev/docs/apps/rest-apis/scopes/#scopes-for-service-apps).\n\nTo generate an access token using client credentials, you must:\n\n- Set `grant_type` to `client_credentials`.\n- Authenticate the request with your client ID and client secret, as described in **Endpoint authentication**.\n- Optionally, set `scope` to the scopes that the token needs. If you omit `scope`, the token is granted all the scopes that are enabled for your app in the Developer Portal.\n\nThe response doesn't include a refresh token. When the access token expires, generate a new one by making the same request again.",
      operationId: 'exchangeAccessToken',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ExchangeAccessTokenResponseSchema)),
            },
          },
          description: 'OK',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                client_id_body_param_multiple_values: {
                  $ref: '#/components/examples/ClientIdBodyParamMultipleValues',
                },
                client_id_body_param_blank: {
                  $ref: '#/components/examples/ClientIdBodyParamBlank',
                },
                client_secret_body_param_multiple_values: {
                  $ref: '#/components/examples/ClientSecretBodyParamMultipleValues',
                },
                client_id_basic_auth_param_blank: {
                  $ref: '#/components/examples/ClientIdBasicAuthParamBlank',
                },
                secret_basic_auth_param_blank: {
                  $ref: '#/components/examples/SecretBasicAuthParamBlank',
                },
                bad_request_body_too_large: {
                  $ref: '#/components/examples/BadRequestBodyTooLarge',
                },
                invalid_refresh_token: { $ref: '#/components/examples/InvalidRefreshToken' },
                unauthorized_client: { $ref: '#/components/examples/UnauthorizedClientError' },
                token_exchange_invalid_request: {
                  $ref: '#/components/examples/TokenExchangeInvalidRequest',
                },
                token_exchange_invalid_grant: {
                  $ref: '#/components/examples/TokenExchangeInvalidGrant',
                },
                token_exchange_unauthorized_client: {
                  $ref: '#/components/examples/TokenExchangeUnauthorizedClient',
                },
                token_exchange_unsupported_grant_type: {
                  $ref: '#/components/examples/TokenExchangeUnsupportedGrantType',
                },
                token_exchange_invalid_scope: {
                  $ref: '#/components/examples/TokenExchangeInvalidScope',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              examples: {
                client_secret_invalid: { $ref: '#/components/examples/ClientSecretInvalid' },
                access_token_missing: { $ref: '#/components/examples/AccessTokenMissing' },
                token_exchange_invalid_client: {
                  $ref: '#/components/examples/TokenExchangeInvalidClient',
                },
                token_exchange_unauthorized_user: {
                  $ref: '#/components/examples/TokenExchangeUnauthorizedUser',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '429': {
          content: {
            'application/json': {
              examples: {
                too_many_token_exchange_requests: {
                  $ref: '#/components/examples/TooManyTokenExchangeRequests',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Too Many Requests',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(OauthErrorSchema)) },
          },
          description: 'Error Response',
        },
      },
      security: [{}, { basicAuth: [] }],
      tags: ['oauth'],
    }),
    validator('form', Schema.toStandardSchemaV1(ExchangeAccessTokenRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/oauth/introspect',
    describeRoute({
      description:
        "Introspect an access token to see whether it is valid and active. You can also verify some token properties, such as its claims, scopes, and validity times.\n\nRequests to this endpoint require authentication with your client ID and client secret, using _one_ of the following methods:\n\n- **Basic access authentication** (Recommended): For [basic access authentication](https://en.wikipedia.org/wiki/Basic_access_authentication), the `{credentials}` string must be a Base64 encoded value of `{client id}:{client secret}`.\n- **Body parameters**: Provide your app's credentials using the `client_id` and `client_secret` body parameters.\n\nThis endpoint can't be called from a user's web-browser client because it uses client authentication with client secrets. Requests must come from your app's backend, otherwise they'll be blocked by Canva's [Cross-Origin Resource Sharing (CORS)](https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS) policy.",
      operationId: 'introspectToken',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IntrospectTokenResponseSchema)),
            },
          },
          description: 'OK',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                client_id_body_param_multiple_values: {
                  $ref: '#/components/examples/ClientIdBodyParamMultipleValues',
                },
                client_id_body_param_blank: {
                  $ref: '#/components/examples/ClientIdBodyParamBlank',
                },
                client_secret_body_param_multiple_values: {
                  $ref: '#/components/examples/ClientSecretBodyParamMultipleValues',
                },
                client_id_basic_auth_param_blank: {
                  $ref: '#/components/examples/ClientIdBasicAuthParamBlank',
                },
                secret_basic_auth_param_blank: {
                  $ref: '#/components/examples/SecretBasicAuthParamBlank',
                },
                bad_request_body_too_large: {
                  $ref: '#/components/examples/BadRequestBodyTooLarge',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              examples: {
                client_secret_invalid: { $ref: '#/components/examples/ClientSecretInvalid' },
                access_token_missing: { $ref: '#/components/examples/AccessTokenMissing' },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(OauthErrorSchema)) },
          },
          description: 'Error Response',
        },
      },
      security: [{}, { basicAuth: [] }],
      tags: ['oauth'],
    }),
    validator('form', Schema.toStandardSchemaV1(IntrospectTokenRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/oauth/revoke',
    describeRoute({
      description:
        "Revoke an access token or a refresh token.\n\nIf you revoke a _refresh token_, be aware that:\n\n- The refresh token's lineage is also revoked. This means that access tokens created from that refresh token are also revoked.\n- The user's consent for your app is also revoked. This means that the user must go through the OAuth process again to use your app.\n\nRequests to this endpoint require authentication with your client ID and client secret, using _one_ of the following methods:\n\n- **Basic access authentication** (Recommended): For [basic access authentication](https://en.wikipedia.org/wiki/Basic_access_authentication), the `{credentials}` string must be a Base64 encoded value of `{client id}:{client secret}`.\n- **Body parameters**: Provide your app's credentials using the `client_id` and `client_secret` body parameters.\n\nThis endpoint can't be called from a user's web-browser client because it uses client authentication with client secrets. Requests must come from your app's backend, otherwise they'll be blocked by Canva's [Cross-Origin Resource Sharing (CORS)](https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS) policy.",
      operationId: 'revokeTokens',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RevokeTokensResponseSchema)),
            },
          },
          description: 'OK',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                client_id_body_param_multiple_values: {
                  $ref: '#/components/examples/ClientIdBodyParamMultipleValues',
                },
                client_id_body_param_blank: {
                  $ref: '#/components/examples/ClientIdBodyParamBlank',
                },
                client_secret_body_param_multiple_values: {
                  $ref: '#/components/examples/ClientSecretBodyParamMultipleValues',
                },
                client_id_basic_auth_param_blank: {
                  $ref: '#/components/examples/ClientIdBasicAuthParamBlank',
                },
                secret_basic_auth_param_blank: {
                  $ref: '#/components/examples/SecretBasicAuthParamBlank',
                },
                bad_request_body_too_large: {
                  $ref: '#/components/examples/BadRequestBodyTooLarge',
                },
                invalid_token: { $ref: '#/components/examples/InvalidTokenError' },
                invalid_request: { $ref: '#/components/examples/InvalidRequestError' },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              examples: {
                client_secret_invalid: { $ref: '#/components/examples/ClientSecretInvalid' },
                access_token_missing: { $ref: '#/components/examples/AccessTokenMissing' },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(OauthErrorSchema)) },
          },
          description: 'Error Response',
        },
      },
      security: [{}, { basicAuth: [] }],
      tags: ['oauth'],
    }),
    validator('form', Schema.toStandardSchemaV1(RevokeTokensRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/oidc/jwks',
    describeRoute({
      description:
        'Gets the JSON Web Key Set (public keys) for OIDC. These keys are used to verify JWTs in OpenID Connect flows.',
      operationId: 'getOidcJwks',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(JsonWebKeySetSchema)),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Error Response',
        },
      },
      security: [],
      tags: ['oidc'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/oidc/userinfo',
    describeRoute({
      description:
        'Fetches the current UserInfo claims for the authorized user. This is the same fields\nreturned by a id_token returns during authorization.\n\nThe claims returned depend on the granted scopes: `profile` claims (`name`, `given_name`,\n`family_name`) are only returned when the `profile` scope is granted, and `email` claims\n(`email`, `email_verified`) are only returned when the `email` scope is granted. The\n`openid` scope is always required.',
      operationId: 'userInfo',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UserInfoResponseSchema)),
            },
          },
          description: 'OK',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Unauthorized',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Error Response',
        },
      },
      security: [
        { oauthAuthCode: ['openid', 'profile', 'email'] },
        { oauthAuthCode: ['openid', 'profile'] },
        { oauthAuthCode: ['openid', 'email'] },
      ],
      tags: ['oidc'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/resizes',
    describeRoute({
      description:
        "<Availability>\n\nTo use this API, your app must act on behalf of a user that's on a Canva plan with premium features (such as Canva Pro).\n\nUsers on the Canva Free plan have access to a limited trial. For more information, see [Trial quotas](https://www.canva.dev/docs/apps/rest-apis/requests-responses/#trial-quotas).\n\n</Availability>\n\nStarts a new [asynchronous job](https://www.canva.dev/docs/apps/rest-apis/requests-responses/#asynchronous-job-endpoints)\nto create a resized copy of a design. The new resized design is\nadded to the top level of the user's\n[projects](https://www.canva.com/help/find-designs-and-folders/) (`root` folder).\n\nTo resize a design into a new design, you can either:\n\n  - Use a preset design type.\n  - Set height and width dimensions for a custom design.\n\nNote the following behaviors and restrictions when resizing designs:\n- Designs can be resized to a maximum area of 25,000,000 pixels squared.\n- Resizing designs using the Canva REST APIs always creates a new design. In-place resizing is currently not available in the Canva REST APIs, but can be done in the Canva UI.\n- Resizing a multi-page design results in all pages of the design being resized. Resizing a section of a design is only available in the Canva UI.\n- [Canva docs](https://www.canva.com/create/documents/) and [emails](https://www.canva.com/emails/) can't be resized, and other design types can't be resized to a Canva doc or email.\n- Canva Code designs can't be resized, and other design types can't be resized to a Canva Code design.\n\n<Note>\nFor more information on the workflow for using asynchronous jobs,\nsee [API requests and responses](https://www.canva.dev/docs/apps/rest-apis/requests-responses/#asynchronous-job-endpoints).\nYou can check the status and get the results of resize jobs created with this API using the\n[Get design resize job API](https://www.canva.dev/docs/apps/rest-apis/reference/resizes/get-design-resize-job/).\n</Note>",
      operationId: 'createDesignResizeJob',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                in_progress: { $ref: '#/components/examples/InProgressResizeJobExample' },
                success: { $ref: '#/components/examples/SuccessResizeJobExample' },
                failed: { $ref: '#/components/examples/FailedResizeJobExample' },
              },
              schema: resolver(Schema.toStandardSchemaV1(CreateDesignResizeJobResponseSchema)),
            },
          },
          description: 'OK',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                unsupported_design_type: {
                  $ref: '#/components/examples/UnsupportedDesignTypeError',
                },
                invalid_design_type: { $ref: '#/components/examples/InvalidDesignTypeError' },
                invalid_design_type_input: {
                  $ref: '#/components/examples/InvalidDesignTypeInputError',
                },
                dimensions_below_minimum: {
                  $ref: '#/components/examples/DimensionsBelowMinimumError',
                },
                dimensions_above_maximum: {
                  $ref: '#/components/examples/DimensionsAboveMaximumError',
                },
                area_above_maximum: { $ref: '#/components/examples/AreaAboveMaximumError' },
                design_not_resizable: { $ref: '#/components/examples/DesignNotResizableError' },
                page_index_out_of_bounds: {
                  $ref: '#/components/examples/PageIndexOutOfBoundsError',
                },
                responsive_pages_not_supported: {
                  $ref: '#/components/examples/ResponsivePagesNotSupportedError',
                },
                controlled_pages_not_supported: {
                  $ref: '#/components/examples/ControlledPagesNotSupportedError',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Bad Request',
        },
        '402': {
          content: {
            'application/json': {
              examples: {
                user_payment_required: { $ref: '#/components/examples/UserPaymentRequiredError' },
                app_payment_required: { $ref: '#/components/examples/AppPaymentRequiredError' },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Payment Required',
          'x-http-status-code': 402,
        },
        '403': {
          content: {
            'application/json': {
              examples: {
                missing_resize_capability: {
                  $ref: '#/components/examples/MissingResizeCapabilityError',
                },
                design_resize_not_allowed: {
                  $ref: '#/components/examples/DesignResizeNotAllowedError',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                resize_design_not_found: {
                  $ref: '#/components/examples/ResizeDesignNotFoundError',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Not Found',
        },
        '429': {
          content: {
            'application/json': {
              examples: {
                feature_quota_exceeded: { $ref: '#/components/examples/FeatureQuotaExceededError' },
              },
              schema: resolver(Schema.toStandardSchemaV1(FeatureQuotaExceededErrorSchema)),
            },
          },
          description: 'Too Many Requests',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Error Response',
        },
      },
      security: [
        { oauthClientCredentials: ['service:design:content:read', 'service:design:content:write'] },
        { oauthAuthCode: ['design:content:read', 'design:content:write'] },
      ],
      tags: ['resize'],
    }),
    validator('json', Schema.toStandardSchemaV1(CreateDesignResizeJobRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/resizes/:jobId',
    describeRoute({
      description:
        "<Availability>\n\nTo use this API, your app must act on behalf of a user that's on a Canva plan with premium features (such as Canva Pro).\n\nUsers on the Canva Free plan have access to a limited trial. For more information, see [Trial quotas](https://www.canva.dev/docs/apps/rest-apis/requests-responses/#trial-quotas).\n\n</Availability>\n\nGets the result of a design resize job that was created using the [Create design resize\njob API](https://www.canva.dev/docs/apps/rest-apis/reference/resizes/create-design-resize-job/).\n\nIf the job is successful, the response includes a summary of the new resized design, including its metadata.\n\nYou might need to make multiple requests to this endpoint until you get a `success` or `failed` status.\nFor more information on the workflow for using asynchronous jobs,\nsee [API requests and responses](https://www.canva.dev/docs/apps/rest-apis/requests-responses/#asynchronous-job-endpoints).",
      operationId: 'getDesignResizeJob',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                in_progress: { $ref: '#/components/examples/InProgressResizeJobExample' },
                success: { $ref: '#/components/examples/SuccessResizeJobExample' },
                failed: { $ref: '#/components/examples/FailedResizeJobExample' },
              },
              schema: resolver(Schema.toStandardSchemaV1(GetDesignResizeJobResponseSchema)),
            },
          },
          description: 'OK',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                resize_job_not_found: { $ref: '#/components/examples/ResizeJobNotFoundError' },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Not Found',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Error Response',
        },
      },
      security: [
        { oauthClientCredentials: ['service:design:content:read', 'service:design:content:write'] },
        { oauthAuthCode: ['design:content:read', 'design:content:write'] },
      ],
      tags: ['resize'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ jobId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/users/me',
    describeRoute({
      description:
        'Returns the User ID and Team ID of the user\naccount associated with the provided access token.',
      operationId: 'usersMe',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UsersMeResponseSchema)),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Error Response',
        },
      },
      security: [{ oauthAuthCode: [] }],
      tags: ['user'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/users/me/capabilities',
    describeRoute({
      description:
        'Lists the API capabilities for the user account associated with the provided access token. For more information, see [Capabilities](https://www.canva.dev/docs/apps/rest-apis/capabilities/).',
      operationId: 'getUserCapabilities',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetUserCapabilitiesResponseSchema)),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Error Response',
        },
      },
      security: [{ oauthAuthCode: ['profile:read'] }],
      tags: ['user'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/users/me/profile',
    describeRoute({
      description:
        'Currently, this returns the display name of the user account associated with the provided access token. More user information is expected to be included in the future.',
      operationId: 'getUserProfile',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UserProfileResponseSchema)),
            },
          },
          description: 'OK',
        },
        '404': {
          content: {
            'application/json': {
              examples: { user_not_found: { $ref: '#/components/examples/UserNotFoundError' } },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Not Found',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Error Response',
        },
      },
      security: [{ oauthAuthCode: ['profile:read'] }],
      tags: ['user'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
