import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  AgencyOwnedAdAccountRequestSchema,
  AgencyOwnedAdAccountRequestAcceptanceCreateSchema,
  AgencyOwnedAdAccountRequestChangesUpdateSchema,
  AgencyOwnedAdAccountRequestDirectionSchema,
  AgencyOwnedAdAccountRequestRejectionCreateSchema,
  AgencyOwnedAdAccountRequestStatusSchema,
  AgencyOwnedPartnerAdAccountRequestSchema,
  AgencyOwnedPartnerAdAccountRequestCreateSchema,
  AllowedDomainsSchema,
  AssetGroupDeletionSchema,
  AssetGroupDeletionDeleteSchema,
  AssetGroupInputSchema,
  AssetGroupInputCreateSchema,
  AssetGroupModificationSchema,
  AssetGroupModificationReadOrUpdateSchema,
  AssetPermissionTypeSchema,
  AssetSearchBySchema,
  AssetSortBySchema,
  AssetSourceSchema,
  AudienceSchema,
  AudienceAccountTypeSchema,
  AuthRespondInvitesBodySchema,
  BaseBusinessAssetsSchema,
  BusinessAggregatedTimelineAnalyticsSchema,
  BusinessAnalyticsSchema,
  BusinessAssetsGetResponseSchema,
  BusinessMemberAssetsGetResponseSchema,
  BusinessMembersAssetAccessDeleteBodySchema,
  BusinessPartnerTypeSchema,
  BusinessPartnersGetResponseSchema,
  BusinessToAdAccountSharedAudienceSchema,
  BusinessToAdAccountSharedAudienceUpdateWithRequiredBodySchema,
  BusinessToBusinessSharedAudienceSchema,
  BusinessToBusinessSharedAudienceUpdateWithRequiredBodySchema,
  CancelInvitesRequestSchema,
  CancelInvitesResponseSchema,
  CountrySchema,
  CreateAssetAccessRequestBodySchema,
  CreateAssetAccessRequestResponseSchema,
  CreateAssetInvitesRequestSchema,
  CreateInvitesResultsResponseArraySchema,
  CreateMembershipOrPartnershipInvitesBodySchema,
  DeleteBusinessMembershipBodySchema,
  DeleteBusinessPartnersSchema,
  DeleteBusinessPartnersDeleteSchema,
  DeleteMemberAccessResultsResponseArraySchema,
  DeletePartnerAssetAccessBodySchema,
  DeletePartnerAssetAccessResultsResponseArraySchema,
  GranularitySchema,
  InviteFilterStatusSchema,
  InviteResponseSchema,
  InviteTypeSchema,
  MemberBusinessRoleSchema,
  MetricsCampaignSummaryStatusSchema,
  MetricsObjectiveTypeSchema,
  NonDraftEntityStatusSchema,
  OrderSchema,
  PartnerTypeSchema,
  PermissionsWithOwnerSchema,
  PinterestLibErrorSchema,
  PinterestLibISO8601DateFormatSchema,
  PinterestLibIntegerFormatTypeSchema,
  ReportingColumnSchema,
  RespondToInvitesResponseArraySchema,
  RmnBillingContractSchema,
  RmnBillingContractAcceptanceUpdateSchema,
  RmnBillingContractHistoryEntrySchema,
  RmnPartnershipInviteSchema,
  RmnPartnershipInviteCreateSchema,
  SharedAudienceAccountSchema,
  SystemUserUpdateWithRequiredBodySchema,
  UpdateBusinessMembershipsBodySchema,
  UpdateBusinessMembershipsResponseSchema,
  UpdateInvitesResultsResponseArraySchema,
  UpdateMemberAssetAccessBodySchema,
  UpdateMemberAssetsResultsResponseArraySchema,
  UpdatePartnerAssetAccessBodySchema,
  UpdatePartnerAssetsResultsResponseArraySchema,
  UserBusinessRoleBindingSchema,
  UserSingleAssetBindingSchema,
} from '../components'

export const businessesHandler = new Hono()
  .get(
    '/businesses/employers',
    describeRoute({
      operationId: 'get/business_employers',
      summary: 'List business employers for user',
      description: "Get all of the viewing user's business employers.",
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'bookmark?': 'string | null',
                  items: type(UserBusinessRoleBindingSchema).array(),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['biz_access:read'] }],
      tags: ['business_access_relationships'],
    }),
    validator(
      'query',
      type({
        'assets_summary?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'bookmark?': 'string',
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/businesses/invites',
    describeRoute({
      operationId: 'respond_business_access_invites',
      summary: 'Accept or decline an invite/request',
      description: 'Accept or decline invites or requests.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': { schema: resolver(RespondToInvitesResponseArraySchema) },
          },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['biz_access:read', 'biz_access:write'] }],
      tags: ['business_access_invite'],
    }),
    validator('json', AuthRespondInvitesBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/businesses/:business_id/ad_account_requests',
    describeRoute({
      operationId: 'agency_owned_ad_account_requests/list',
      summary: 'Get AOAA requests',
      description: 'Get Agency Owned Ad Account (AOAA) requests.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(type(AgencyOwnedAdAccountRequestSchema).array()),
            },
          },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['biz_access:read'] }],
      tags: ['business_access_invite'],
    }),
    validator(
      'param',
      type({
        business_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
      }),
    ),
    validator(
      'query',
      type({
        'partner_id?': PinterestLibIntegerFormatTypeSchema,
        'request_ids?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(PinterestLibIntegerFormatTypeSchema).array(),
        ),
        'statuses?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(AgencyOwnedAdAccountRequestStatusSchema).array(),
        ),
        'request_direction?': AgencyOwnedAdAccountRequestDirectionSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/businesses/:business_id/ad_account_requests/accept',
    describeRoute({
      operationId: 'agency_owned_ad_account_requests/accept',
      summary: 'Accept AOAA requests',
      description:
        "Bulk accept agency owned ad account (AOAA) requests on behalf of the requesting business. Each accepted request transitions to ACCEPTED and the owning business's biz admins/owner are notified by email.",
      responses: {
        '200': { description: 'The request has succeeded.' },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['biz_access:write'] }],
      tags: ['business_access_invite'],
    }),
    validator(
      'param',
      type({
        business_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
      }),
    ),
    validator('json', AgencyOwnedAdAccountRequestAcceptanceCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/businesses/:business_id/ad_account_requests/reject',
    describeRoute({
      operationId: 'agency_owned_ad_account_requests/reject',
      summary: 'Reject AOAA requests',
      description:
        "Bulk reject agency owned ad account (AOAA) requests on behalf of the requesting business. Each rejected request transitions to DECLINED and the owning business's biz admins/owner are notified by email.",
      responses: {
        '200': { description: 'The request has succeeded.' },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['biz_access:write'] }],
      tags: ['business_access_invite'],
    }),
    validator(
      'param',
      type({
        business_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
      }),
    ),
    validator('json', AgencyOwnedAdAccountRequestRejectionCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/businesses/:business_id/analytics',
    describeRoute({
      operationId: 'business_analytics/read',
      summary: 'Get business analytics',
      description:
        '**This endpoint is currently in beta and not available to all apps. [Learn more](/docs/getting-started/using-beta-and-restricted-features/).**\n\nGet analytics broken down by the requested entity type per entity over the requested time window.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: { 'application/json': { schema: resolver(BusinessAnalyticsSchema) } },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['ads:read'] }],
      tags: ['business_access_analytics'],
    }),
    validator('param', type({ business_id: PinterestLibIntegerFormatTypeSchema })),
    validator(
      'query',
      type({
        rmn_account_scope: AssetSourceSchema,
        'metric_scope?': "'RMN_DEDICATED' | 'ALL_BUSINESS'",
        start_date: PinterestLibISO8601DateFormatSchema,
        end_date: PinterestLibISO8601DateFormatSchema,
        'objective_types?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(MetricsObjectiveTypeSchema).array()).and(type('unknown[] >= 1')),
        ),
        'click_window_days?': "'DAYS_0' | 'DAYS_1' | 'DAYS_7' | 'DAYS_30' | 'DAYS_60'",
        'engagement_window_days?': "'DAYS_0' | 'DAYS_1' | 'DAYS_7' | 'DAYS_30' | 'DAYS_60'",
        'view_window_days?': "'DAYS_0' | 'DAYS_1' | 'DAYS_7' | 'DAYS_30' | 'DAYS_60'",
        'conversion_report_time?': "'TIME_OF_AD_ACTION' | 'TIME_OF_CONVERSION'",
        'campaign_summary_statuses?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(MetricsCampaignSummaryStatusSchema).array()).and(type('unknown[] >= 1')),
        ),
        metrics: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(ReportingColumnSchema).array()).and(type('unknown[] >= 1')),
        ),
        'break_down_type?':
          "'PARTNER' | 'PINNER_LIST' | 'AD_ACCOUNT' | 'CAMPAIGN' | 'PIN' | 'AD_FORMAT'",
        'search_value?': 'string',
        'countries_filter?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(CountrySchema).array(),
        ),
        'advertisers_exclude_filter?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(PinterestLibIntegerFormatTypeSchema).array(),
        ),
        'advertiser_active_filter?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'partner_ids?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/businesses/:business_id/analytics/aggregated_timeline',
    describeRoute({
      operationId: 'business_analytics_aggregated_timeline/read',
      summary: 'Get aggregated timeline business analytics',
      description:
        '**This endpoint is currently in beta and not available to all apps. [Learn more](/docs/getting-started/using-beta-and-restricted-features/).**\n\nGet aggregated analytics across business entities over a timeline.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': { schema: resolver(BusinessAggregatedTimelineAnalyticsSchema) },
          },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['ads:read'] }],
      tags: ['business_access_analytics'],
    }),
    validator('param', type({ business_id: PinterestLibIntegerFormatTypeSchema })),
    validator(
      'query',
      type({
        rmn_account_scope: AssetSourceSchema,
        'metric_scope?': "'RMN_DEDICATED' | 'ALL_BUSINESS'",
        start_date: PinterestLibISO8601DateFormatSchema,
        end_date: PinterestLibISO8601DateFormatSchema,
        'objective_types?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(MetricsObjectiveTypeSchema).array()).and(type('unknown[] >= 1')),
        ),
        'click_window_days?': "'DAYS_0' | 'DAYS_1' | 'DAYS_7' | 'DAYS_30' | 'DAYS_60'",
        'engagement_window_days?': "'DAYS_0' | 'DAYS_1' | 'DAYS_7' | 'DAYS_30' | 'DAYS_60'",
        'view_window_days?': "'DAYS_0' | 'DAYS_1' | 'DAYS_7' | 'DAYS_30' | 'DAYS_60'",
        'conversion_report_time?': "'TIME_OF_AD_ACTION' | 'TIME_OF_CONVERSION'",
        'campaign_summary_statuses?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(MetricsCampaignSummaryStatusSchema).array()).and(type('unknown[] >= 1')),
        ),
        'break_down_type?': "'PARTNER' | 'AD_ACCOUNT'",
        metrics: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(ReportingColumnSchema).array()).and(type('1 <= unknown[] <= 2')),
        ),
        granularity: GranularitySchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/businesses/:business_id/asset_groups',
    describeRoute({
      operationId: 'asset_group/create',
      summary: 'Create a new asset group.',
      description:
        'Create a new asset group with the specified parameters.\n- An [asset group](https://help.pinterest.com/en/business/article/asset-groups) is a custom group of assets based on how you would like to manage your accounts.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: { 'application/json': { schema: resolver(AssetGroupInputSchema) } },
        },
        '201': {
          description: 'Resource create operation completed successfully.',
          content: { 'application/json': { schema: resolver(AssetGroupInputSchema) } },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['biz_access:read', 'biz_access:write'] }],
      tags: ['business_access_assets'],
    }),
    validator(
      'param',
      type({
        business_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
      }),
    ),
    validator('json', AssetGroupInputCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/businesses/:business_id/asset_groups',
    describeRoute({
      operationId: 'asset_group/delete',
      summary: 'Delete asset groups.',
      description: 'Delete a batch of asset groups.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: { 'application/json': { schema: resolver(AssetGroupDeletionSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['biz_access:read', 'biz_access:write'] }],
      tags: ['business_access_assets'],
    }),
    validator(
      'param',
      type({
        business_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
      }),
    ),
    validator('json', AssetGroupDeletionDeleteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/businesses/:business_id/asset_groups',
    describeRoute({
      operationId: 'asset_group/update',
      summary: 'Update asset groups.',
      description: 'Update a batch of asset groups with the specified parameters.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: { 'application/json': { schema: resolver(AssetGroupModificationSchema) } },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['biz_access:read', 'biz_access:write'] }],
      tags: ['business_access_assets'],
    }),
    validator(
      'param',
      type({
        business_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
      }),
    ),
    validator('json', AssetGroupModificationReadOrUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/businesses/:business_id/assets',
    describeRoute({
      operationId: 'business_assets/get',
      summary: 'List business assets',
      description:
        'Get all the assets the requesting business has access to. This includes assets the business owns and assets the business has access to through partnerships.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: { 'application/json': { schema: resolver(BusinessAssetsGetResponseSchema) } },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['biz_access:read'] }],
      tags: ['business_access_assets'],
    }),
    validator(
      'param',
      type({
        business_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
      }),
    ),
    validator(
      'query',
      type({
        'permissions?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(PermissionsWithOwnerSchema).array(),
        ),
        'child_asset_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
        'asset_group_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
        'asset_type?':
          "'AD_ACCOUNT' | 'PROFILE' | 'ASSET_GROUP' | 'PINNER_LIST' | 'CONVERSION_TAG' | 'CATALOG' | 'CONSUMER' | 'CONVERSION_SEGMENT'",
        'start_index?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'sort_by?': AssetSortBySchema,
        'sort_ascending?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'search_by?': AssetSearchBySchema,
        'search_value?': 'string',
        'bookmark?': 'string',
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/businesses/:business_id/assets/:asset_id/members',
    describeRoute({
      operationId: 'business_asset_members/get',
      summary: 'Get members with access to asset',
      description:
        'Get all the members the requesting business has granted access to on the given asset.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'bookmark?': 'string | null',
                  items: type(UserSingleAssetBindingSchema).array(),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['biz_access:read'] }],
      tags: ['business_access_assets'],
    }),
    validator(
      'param',
      type({
        business_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
        asset_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
      }),
    ),
    validator(
      'query',
      type({
        'start_index?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'fetch_system_users?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'bookmark?': 'string',
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/businesses/:business_id/assets/:asset_id/partners',
    describeRoute({
      operationId: 'business_asset_partners/get',
      summary: 'Get partners with access to asset',
      description:
        'Get all the partners the requesting business has granted access to on the given asset.\nNote: If the asset has been shared with you, an empty array will be returned. This is because an asset shared with\nyou cannot be shared with a different partner.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'bookmark?': 'string | null',
                  items: type(UserSingleAssetBindingSchema).array(),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['biz_access:read'] }],
      tags: ['business_access_assets'],
    }),
    validator(
      'param',
      type({
        business_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
        asset_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
      }),
    ),
    validator(
      'query',
      type({
        'start_index?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'bookmark?': 'string',
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/businesses/:business_id/audiences',
    describeRoute({
      operationId: 'shared_audiences_for_business/list',
      summary: 'List received audiences for a business',
      description: 'Get a list of received audiences for the given business.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(
                type({ 'bookmark?': 'string | null', items: type(AudienceSchema).array() }),
              ),
            },
          },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['biz_access:read'] }],
      tags: ['audience_sharing'],
    }),
    validator(
      'param',
      type({
        business_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
      }),
    ),
    validator(
      'query',
      type({
        'order?': OrderSchema,
        'bookmark?': 'string',
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/businesses/:business_id/audiences/ad_accounts/shared',
    describeRoute({
      operationId: 'update_business_to_ad_account_shared_audience',
      summary: 'Update audience sharing from a business to ad accounts',
      description:
        'From a business, share a specific audience with other ad account(s), or revoke access to a previously shared audience.\n\n- If the business is the owner of the audience, it can share with any ad account within the same business hierarchy.\n- If the business is the recipient of the audience, it can share with any of its owned ad accounts.\n\nThis endpoint is not available to all apps. [Learn more](/docs/getting-started/using-beta-and-restricted-features/).',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': { schema: resolver(BusinessToAdAccountSharedAudienceSchema) },
          },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['biz_access:write'] }],
      tags: ['audience_sharing'],
    }),
    validator(
      'param',
      type({
        business_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
      }),
    ),
    validator('json', BusinessToAdAccountSharedAudienceUpdateWithRequiredBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/businesses/:business_id/audiences/businesses/shared',
    describeRoute({
      operationId: 'update_business_to_business_shared_audience',
      summary: 'Update audience sharing between businesses',
      description:
        'From a business, share a specific audience with another business account, or revoke access to a previously shared audience. Only the audience owner can share the audience with other businesses, and the recipient business must be within the same business hierarchy.\n\nThis endpoint is not available to all apps. [Learn more](/docs/getting-started/using-beta-and-restricted-features/).',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': { schema: resolver(BusinessToBusinessSharedAudienceSchema) },
          },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['biz_access:write'] }],
      tags: ['audience_sharing'],
    }),
    validator(
      'param',
      type({
        business_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
      }),
    ),
    validator('json', BusinessToBusinessSharedAudienceUpdateWithRequiredBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/businesses/:business_id/audiences/shared/accounts',
    describeRoute({
      operationId: 'business_account_audiences_shared_accounts/list',
      summary: 'List accounts with access to an audience owned by a business',
      description:
        'List all ad accounts and/or businesses that have access to a specific audience. The audience must either be owned by an ad account in the requesting business, or it must have been shared with the requesting business. If the requesting business is not the owner of the audience, only ad accounts owned by the requesting business will be returned.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'bookmark?': 'string | null',
                  items: type(SharedAudienceAccountSchema).array(),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['biz_access:read'] }],
      tags: ['audience_sharing'],
    }),
    validator(
      'param',
      type({
        business_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
      }),
    ),
    validator(
      'query',
      type({
        audience_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        account_type: AudienceAccountTypeSchema,
        'bookmark?': 'string',
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/businesses/:business_id/invites',
    describeRoute({
      operationId: 'get/invites',
      summary: 'Get invites/requests',
      description:
        'Get the membership/partnership invites and/or requests for the authorized user.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(
                type({ 'bookmark?': 'string | null', items: type(InviteResponseSchema).array() }),
              ),
            },
          },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['biz_access:read'] }],
      tags: ['business_access_invite'],
    }),
    validator(
      'param',
      type({
        business_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character')),
      }),
    ),
    validator(
      'query',
      type({
        'assets_summary?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'is_member?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'invite_status?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(InviteFilterStatusSchema).array()).and(type('unknown[] >= 1')),
        ),
        'invite_type?': InviteTypeSchema,
        'bookmark?': 'string',
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/businesses/:business_id/invites',
    describeRoute({
      operationId: 'create_membership_or_partnership_invites',
      summary: 'Create invites or requests',
      description:
        'Create batch invites or requests. Can create batch invites or requests as described below.\n- Invite members to join the business. This would required specifying the following:\n    - invite_type="MEMBER_INVITE"\n    - business_role="EMPLOYEE" OR business_role="BIZ_ADMIN" (To learn more about business roles, visit\n    https://help.pinterest.com/en/business/article/profile-permissions-in-business-access.)\n    - members\n- Invite partners to access your business assets. This would require specifying the following:\n    - invite_type="PARTNER_INVITE"\n    - business_role="PARTNER"\n    - partners\n- Request to be a partner so you can access their assets. This would require specifying the following:\n    - invite_type="PARTNER_REQUEST"\n    - business_role="PARTNER"\n    - partners',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': { schema: resolver(CreateInvitesResultsResponseArraySchema) },
          },
        },
        '201': {
          description: 'Resource create operation completed successfully.',
          content: {
            'application/json': { schema: resolver(CreateInvitesResultsResponseArraySchema) },
          },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['biz_access:write'] }],
      tags: ['business_access_invite'],
    }),
    validator(
      'param',
      type({
        business_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character')),
      }),
    ),
    validator('json', CreateMembershipOrPartnershipInvitesBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/businesses/:business_id/invites',
    describeRoute({
      operationId: 'cancel_invites_or_requests',
      summary: 'Cancel invites/requests',
      description: 'Cancel membership/partnership invites and/or requests.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: { 'application/json': { schema: resolver(CancelInvitesResponseSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['biz_access:write'] }],
      tags: ['business_access_invite'],
    }),
    validator(
      'param',
      type({
        business_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character')),
      }),
    ),
    validator('json', CancelInvitesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/businesses/:business_id/invites/assets/access',
    describeRoute({
      operationId: 'create_asset_invites',
      summary: 'Update invite/request with an asset permission',
      description:
        'Assign asset permissions information to an existing invite/request. Can be used to:\n- Request access to a partner\'s asset. Note: This is only for when no existing partnership exists. If an existing\n  partnership exists, use "Create a request to access an existing partner\'s assets" to request access to your\n  partner\'s assets.\n    - invite_type="PARTNER_REQUEST"\n- Invite a partner to access your business assets. Note: This is only for when there is no existing partnership.\n  If there is an existing partnership, use "Assign/Update partner asset permissions" to assign a partner access to\n  new assets.\n    - invite_type="PARTNER_INVITE"\n- Invite a member to access your business assets. Note: This is only for when there is no existing membership.\n  If there is an existing membership, use "Assign/Update member asset permissions" to assign a member access to new\n  assets.\n    - invite_type="MEMBER_INVITE"\n\nTo learn more about permission levels, visit https://help.pinterest.com/en/business/article/business-manager-overview.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': { schema: resolver(UpdateInvitesResultsResponseArraySchema) },
          },
        },
        '201': {
          description: 'Resource create operation completed successfully.',
          content: {
            'application/json': { schema: resolver(UpdateInvitesResultsResponseArraySchema) },
          },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['biz_access:read', 'biz_access:write'] }],
      tags: ['business_access_invite'],
    }),
    validator(
      'param',
      type({
        business_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
      }),
    ),
    validator('json', CreateAssetInvitesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/businesses/:business_id/members',
    describeRoute({
      operationId: 'get/business_members',
      summary: 'Get business members',
      description:
        "Get all members of the specified business. The return response will include the member's business_role and assets they have access to if assets_summary=TRUE",
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'bookmark?': 'string | null',
                  items: type(UserBusinessRoleBindingSchema).array(),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['biz_access:read'] }],
      tags: ['business_access_relationships'],
    }),
    validator(
      'param',
      type({
        business_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
      }),
    ),
    validator(
      'query',
      type({
        'fetch_system_users?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'assets_summary?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'business_roles?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(MemberBusinessRoleSchema).array(),
        ),
        'member_ids?': type('string').narrow(
          (data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'),
        ),
        'start_index?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'bookmark?': 'string',
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/businesses/:business_id/members',
    describeRoute({
      operationId: 'delete_business_membership',
      summary: 'Terminate business memberships',
      description: 'Terminate memberships between the specified members and your business.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(
                type({ 'deleted_members?': type(PinterestLibIntegerFormatTypeSchema).array() }),
              ),
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['biz_access:read', 'biz_access:write'] }],
      tags: ['business_access_relationships'],
    }),
    validator(
      'param',
      type({
        business_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
      }),
    ),
    validator('json', DeleteBusinessMembershipBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/businesses/:business_id/members',
    describeRoute({
      operationId: 'update/business_memberships',
      summary: "Update member's business role",
      description: "Update a member's business role within the business.",
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': { schema: resolver(UpdateBusinessMembershipsResponseSchema) },
          },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['biz_access:write'] }],
      tags: ['business_access_relationships'],
    }),
    validator(
      'param',
      type({
        business_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
      }),
    ),
    validator('json', UpdateBusinessMembershipsBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/businesses/:business_id/members/assets/access',
    describeRoute({
      operationId: 'business_members_asset_access/delete',
      summary: 'Delete member access to asset',
      description: "Terminate multiple members' access to an asset.",
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': { schema: resolver(DeleteMemberAccessResultsResponseArraySchema) },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['biz_access:write'] }],
      tags: ['business_access_assets'],
    }),
    validator(
      'param',
      type({
        business_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
      }),
    ),
    validator('json', BusinessMembersAssetAccessDeleteBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/businesses/:business_id/members/assets/access',
    describeRoute({
      operationId: 'business_members_asset_access/update',
      summary: 'Assign/Update member asset permissions',
      description:
        "Grant multiple members access to assets and/or update multiple member's exisiting permissions to an asset.\nNote: Not all listed permissions are applicable to each asset type. For example, PROFILE_PUBLISHER would not be applicable to an asset of type AD_ACCOUNT. The permission level PROFILE_PUBLISHER is only available to an asset of the type PROFILE.",
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': { schema: resolver(UpdateMemberAssetsResultsResponseArraySchema) },
          },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['biz_access:write'] }],
      tags: ['business_access_assets'],
    }),
    validator(
      'param',
      type({
        business_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
      }),
    ),
    validator('json', UpdateMemberAssetAccessBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/businesses/:business_id/members/:member_id/assets',
    describeRoute({
      operationId: 'business_member_assets/get',
      summary: 'Get assets assigned to a member',
      description:
        'Get assets on which you assigned asset permissions to the given member. Can be used to:\n- get all assets, regardless of asset type or\n- get assets of one asset type by using the asset_type query.\nThe return response will include the permissions the member has to that asset and the asset type.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': { schema: resolver(BusinessMemberAssetsGetResponseSchema) },
          },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['biz_access:read'] }],
      tags: ['business_access_assets'],
    }),
    validator(
      'param',
      type({
        business_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
        member_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
      }),
    ),
    validator(
      'query',
      type({
        'asset_type?':
          "'AD_ACCOUNT' | 'PROFILE' | 'ASSET_GROUP' | 'CATALOG' | 'CONSUMER' | 'CONVERSION_TAG'",
        'start_index?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'sort_by?': AssetSortBySchema,
        'sort_ascending?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'search_by?': AssetSearchBySchema,
        'search_value?': 'string',
        'asset_permission_type?': AssetPermissionTypeSchema,
        'ad_account_statuses?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(NonDraftEntityStatusSchema).array(),
        ),
        'bookmark?': 'string',
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/businesses/:business_id/partners',
    describeRoute({
      operationId: 'get/business_partners',
      summary: 'Get business partners',
      description:
        "Get all partners of the specified business.\n\nIf the assets_summary=TRUE and:\n- partner_type=INTERNAL, the business assets returned are your business assets the partner has access to.\n- partner_type=EXTERNAL, the business assets returned are your partner's business assets the partner has granted you\n  access to.",
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: { 'application/json': { schema: resolver(BusinessPartnersGetResponseSchema) } },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['biz_access:read'] }],
      tags: ['business_access_relationships'],
    }),
    validator(
      'param',
      type({
        business_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
      }),
    ),
    validator(
      'query',
      type({
        'assets_summary?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'partner_type?': PartnerTypeSchema,
        'partner_ids?': type('string').narrow(
          (data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'),
        ),
        'start_index?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'sort_ascending?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'business_partner_type?': BusinessPartnerTypeSchema,
        'bookmark?': 'string',
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/businesses/:business_id/partners',
    describeRoute({
      operationId: 'delete_business_partners',
      summary: 'Terminate business partnerships',
      description:
        'Terminate partnerships between the specified partners and your business.\nNote: You may only batch terminate partners of the same partner type.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: { 'application/json': { schema: resolver(DeleteBusinessPartnersSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['biz_access:write'] }],
      tags: ['business_access_relationships'],
    }),
    validator(
      'param',
      type({
        business_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
      }),
    ),
    validator('json', DeleteBusinessPartnersDeleteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/businesses/:business_id/partners/assets',
    describeRoute({
      operationId: 'delete_partner_asset_access_handler_impl',
      summary: 'Delete partner access to asset',
      description:
        "Terminate multiple partners' access to an asset. If\n- partner_type=INTERNAL: You will terminate a partner's asset access to your business assets.\n- partner_type=EXTERNAL: You will terminate your own access to your partner's business assets.",
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(DeletePartnerAssetAccessResultsResponseArraySchema),
            },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['biz_access:write'] }],
      tags: ['business_access_assets'],
    }),
    validator(
      'param',
      type({
        business_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
      }),
    ),
    validator('json', DeletePartnerAssetAccessBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/businesses/:business_id/partners/assets',
    describeRoute({
      operationId: 'update_partner_asset_access_handler_impl',
      summary: 'Assign/Update partner asset permissions',
      description:
        "Grant multiple partners access to assets and/or update multiple partner's exisiting permissions to an asset.\nIf your partner already had permissions on the asset, they will be overriden with the new permissions you assign to them.\nTo learn more about permission levels, visit https://help.pinterest.com/en/business/article/business-manager-overview\n\nNote: Not all listed permissions are applicable to each asset type. For example, PROFILE_PUBLISHER would not be\napplicable to an asset of type AD_ACCOUNT. The permission level PROFILE_PUBLISHER is only available to an asset of\nthe type PROFILE.",
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': { schema: resolver(UpdatePartnerAssetsResultsResponseArraySchema) },
          },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['biz_access:write'] }],
      tags: ['business_access_assets'],
    }),
    validator(
      'param',
      type({
        business_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
      }),
    ),
    validator('json', UpdatePartnerAssetAccessBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/businesses/:business_id/partners/:partner_id/ad_account_request',
    describeRoute({
      operationId: 'agency_owned_ad_account_requests/create',
      summary: 'Create AOAA request',
      description: 'Create a request for an Agency Owned Ad Account (AOAA).',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': { schema: resolver(AgencyOwnedPartnerAdAccountRequestSchema) },
          },
        },
        '201': {
          description: 'Resource create operation completed successfully.',
          content: {
            'application/json': { schema: resolver(AgencyOwnedPartnerAdAccountRequestSchema) },
          },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['biz_access:write'] }],
      tags: ['business_access_invite'],
    }),
    validator(
      'param',
      type({
        business_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
        partner_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
      }),
    ),
    validator('json', AgencyOwnedPartnerAdAccountRequestCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/businesses/:business_id/partners/:partner_id/ad_account_requests/:agency_owned_ad_account_request_id',
    describeRoute({
      operationId: 'agency_owned_ad_account_requests/delete',
      summary: 'Delete AOAA request',
      description:
        'Deletes the Agency Owned Ad Account (AOAA) request created by the business. The underlying request transitions to CANCELED rather than being hard-deleted, preserving history.',
      responses: {
        '204': { description: 'Resource deleted successfully.' },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['biz_access:write'] }],
      tags: ['business_access_invite'],
    }),
    validator(
      'param',
      type({
        business_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
        partner_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
        agency_owned_ad_account_request_id: PinterestLibIntegerFormatTypeSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/businesses/:business_id/partners/:partner_id/ad_account_requests/:agency_owned_ad_account_request_id',
    describeRoute({
      operationId: 'agency_owned_ad_account_requests/update',
      summary: 'Update AOAA request',
      description:
        'Update a request for an Agency Owned Ad Account (AOAA). If status is updated to PENDING, the invite will be resent. Provide either business_request_status or business_id_to_permissions, but not both.',
      responses: {
        '200': { description: 'The request has succeeded.' },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['biz_access:write'] }],
      tags: ['business_access_invite'],
    }),
    validator(
      'param',
      type({
        business_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
        partner_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
        agency_owned_ad_account_request_id: PinterestLibIntegerFormatTypeSchema,
      }),
    ),
    validator('json', AgencyOwnedAdAccountRequestChangesUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/businesses/:business_id/partners/:partner_id/assets',
    describeRoute({
      operationId: 'business_partner_asset_access/get',
      summary: 'Get assets assigned to a partner or assets assigned by a partner',
      description:
        "Can be used to get the business assets your partner has granted you access to or the business assets you have\ngranted your partner access to. If you specify:\n- partner_type=INTERNAL, you will retrieve your business assets that the partner has access to.\n- partner_type=EXTERNAL, you will retrieve the partner's business assets that the partner has granted you access to.",
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'bookmark?': 'string | null',
                  items: type(BaseBusinessAssetsSchema).array(),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['biz_access:read'] }],
      tags: ['business_access_assets'],
    }),
    validator(
      'param',
      type({
        business_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
        partner_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
      }),
    ),
    validator(
      'query',
      type({
        'partner_type?': "'INTERNAL' | 'EXTERNAL'",
        'asset_type?':
          "'AD_ACCOUNT' | 'PROFILE' | 'ASSET_GROUP' | 'PINNER_LIST' | 'CONVERSION_TAG' | 'CATALOG' | 'CONSUMER' | 'CONVERSION_SEGMENT'",
        'start_index?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'sort_by?': AssetSortBySchema,
        'sort_ascending?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'search_by?': AssetSearchBySchema,
        'search_value?': 'string',
        'bookmark?': 'string',
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/businesses/:business_id/requests/assets/access',
    describeRoute({
      operationId: 'asset_access_requests/create',
      summary: "Create a request to access an existing partner's assets.",
      description:
        "Create a request to access an existing partner's assets with the specified permissions. The request will be sent to the partner for approval. The assets that can be requested are ad accounts and profiles.",
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': { schema: resolver(CreateAssetAccessRequestResponseSchema) },
          },
        },
        '201': {
          description: 'Resource create operation completed successfully.',
          content: {
            'application/json': { schema: resolver(CreateAssetAccessRequestResponseSchema) },
          },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['biz_access:read', 'biz_access:write'] }],
      tags: ['business_access_invite'],
    }),
    validator(
      'param',
      type({
        business_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
      }),
    ),
    validator('json', CreateAssetAccessRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/businesses/:business_id/rmn/contracts/:contract_id',
    describeRoute({
      operationId: 'rmn_billing_contracts/get',
      summary: 'Get RMN billing contract by ID',
      description:
        '**This endpoint is currently in beta and not available to all apps. [Learn more](/docs/getting-started/using-beta-and-restricted-features/).**\n\nGet a specific RMN billing contract by ID with a signed download URL.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: { 'application/json': { schema: resolver(RmnBillingContractSchema) } },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['biz_access:read'] }],
      tags: ['rmn_billing_contract'],
    }),
    validator(
      'param',
      type({
        contract_id: PinterestLibIntegerFormatTypeSchema,
        business_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
      }),
    ),
    validator(
      'query',
      type({
        'client_business_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/businesses/:business_id/rmn/contracts/:contract_id/process',
    describeRoute({
      operationId: 'rmn_billing_contract/process',
      summary: 'Accept RMN billing contract',
      description: 'Accept an RMN billing contract',
      responses: {
        '200': { description: 'The request has succeeded.' },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['biz_access:write'] }],
      tags: ['rmn_billing_contract'],
    }),
    validator(
      'param',
      type({
        business_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
        contract_id: type('string').and(/^\d+$/),
      }),
    ),
    validator('json', RmnBillingContractAcceptanceUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/businesses/:business_id/rmn/partners/:partner_id/allowed_domains',
    describeRoute({
      operationId: 'rmn_allowed_domains/get',
      summary: 'Get allowed domains between RMN and Brand relationship',
      description:
        '**This endpoint is currently in beta and not available to all apps. [Learn more](/docs/getting-started/using-beta-and-restricted-features/).**\n\nGet all the allowed domains between RMN and Brand relationship',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: { 'application/json': { schema: resolver(AllowedDomainsSchema) } },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['biz_access:read'] }],
      tags: ['business_access_relationships'],
    }),
    validator(
      'param',
      type({
        business_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
        partner_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
      }),
    ),
    validator(
      'query',
      type({ partner_type: PartnerTypeSchema, 'acting_business_id?': type('string').and(/^\d+$/) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/businesses/:business_id/rmn/partners/:partner_id/contracts/history',
    describeRoute({
      operationId: 'rmn_billing_contract_history/list',
      summary: 'Get RMN billing contract history',
      description: 'Get the history of RMN billing contracts between a business and the partner.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(type(RmnBillingContractHistoryEntrySchema).array()),
            },
          },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['biz_access:read'] }],
      tags: ['rmn_billing_contract'],
    }),
    validator(
      'param',
      type({
        business_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
        partner_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
      }),
    ),
    validator(
      'query',
      type({
        'partner_type?': PartnerTypeSchema,
        'client_business_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/businesses/:business_id/rmn/partners/:partner_id/invite',
    describeRoute({
      operationId: 'rmn_partnership_invite/create',
      summary: 'Create a RMN partnership invite',
      description:
        '**This endpoint is currently in beta and not available to all apps. [Learn more](/docs/getting-started/using-beta-and-restricted-features/).**\n\nCreates a RMN partnership invite from an RMN to a potential Brand. Currently, invites from Brands to RMNs are not supported.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: { 'application/json': { schema: resolver(RmnPartnershipInviteSchema) } },
        },
        '201': {
          description: 'Resource create operation completed successfully.',
          content: { 'application/json': { schema: resolver(RmnPartnershipInviteSchema) } },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['biz_access:write'] }],
      tags: ['business_access_invite'],
    }),
    validator(
      'param',
      type({
        business_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character')),
        partner_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character')),
      }),
    ),
    validator('json', RmnPartnershipInviteCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/businesses/:business_id/system_users/:system_user_id',
    describeRoute({
      operationId: 'system_user/update',
      summary: 'Update a system user information.',
      description: 'Update a system user information such as name.',
      responses: {
        '200': { description: 'The request has succeeded.' },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['biz_access:read', 'biz_access:write'] }],
      tags: ['business_access_relationships'],
    }),
    validator(
      'param',
      type({
        business_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
        system_user_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
      }),
    ),
    validator('json', SystemUserUpdateWithRequiredBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
