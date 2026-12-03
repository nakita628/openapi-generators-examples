import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AgencyOwnedAdAccountPermissionSchema,
  AgencyOwnedAdAccountRequestDirectionSchema,
  AgencyOwnedAdAccountRequestSchema,
  AgencyOwnedAdAccountRequestStatusSchema,
  AgencyOwnedPartnerAdAccountRequestSchema,
  AllowedDomainsSchema,
  AssetGroupBindingSchema,
  AssetGroupDeletionSchema,
  AssetGroupInputSchema,
  AssetGroupModificationSchema,
  AssetGroupTypesCreateSchema,
  AssetGroupUpdateErrorSchema,
  AssetGroupUpdateItemReadOrUpdateItemSchema,
  AssetPermissionTypeSchema,
  AssetSearchBySchema,
  AssetSortBySchema,
  AssetSourceSchema,
  AudienceAccountTypeSchema,
  AudienceSchema,
  AuthRespondInvitesBodySchema,
  BaseBusinessAssetsSchema,
  BrandInviteDetailsCreateSchema,
  BusinessAggregatedTimelineAnalyticsSchema,
  BusinessAnalyticsSchema,
  BusinessAssetsGetResponseSchema,
  BusinessInviteOrPartnerIdSchema,
  BusinessMemberAssetsGetResponseSchema,
  BusinessPartnerIdTypeSchema,
  BusinessPartnerTypeSchema,
  BusinessPartnersGetResponseSchema,
  BusinessRoleForInviteSchema,
  BusinessToAdAccountSharedAudienceSchema,
  BusinessToBusinessSharedAudienceSchema,
  CancelInvitesResponseSchema,
  CountrySchema,
  CreateAssetAccessRequestItemSchema,
  CreateAssetAccessRequestResponseSchema,
  CreateAssetInvitesRequestItemSchema,
  CreateInvitesResultsResponseArraySchema,
  CurrencySchema,
  DeleteBusinessMembershipMemberSchema,
  DeleteBusinessPartnersSchema,
  DeleteMemberAccessResultsResponseArraySchema,
  DeleteMemberAssetAccessItemSchema,
  DeletePartnerAssetAccessItemSchema,
  DeletePartnerAssetAccessResultsResponseArraySchema,
  GranularitySchema,
  InviteFilterStatusSchema,
  InviteResponseSchema,
  InviteTypeSchema,
  MemberBusinessRoleSchema,
  MetricsCampaignSummaryStatusSchema,
  MetricsObjectiveTypeSchema,
  NonDraftEntityStatusSchema,
  NullablePartnerTypeSchema,
  OperationTypeSchema,
  OrderSchema,
  PartnerTypeSchema,
  PermissionsWithOwnerSchema,
  PinterestLibISO8601DateFormatSchema,
  PinterestLibIntegerFormatTypeSchema,
  ReportingColumnSchema,
  RespondToInvitesResponseArraySchema,
  RmnBillingContractHistoryEntrySchema,
  RmnBillingContractSchema,
  RmnInviteDetailsCreateSchema,
  RmnPartnershipInviteSchema,
  SharedAudienceAccountSchema,
  UpdateBusinessMembershipsBodySchema,
  UpdateBusinessMembershipsResponseSchema,
  UpdateInvitesResultsResponseArraySchema,
  UpdateMemberAssetAccessItemSchema,
  UpdateMemberAssetsResultsResponseArraySchema,
  UpdatePartnerAssetAccessItemSchema,
  UpdatePartnerAssetsResultsResponseArraySchema,
  UserBusinessRoleBindingSchema,
  UserSingleAssetBindingSchema,
} from '../components'

const t = initTRPC.create()

export const businessesRouter = t.router({
  getBusinessesEmployers: t.procedure
    .input(
      type({
        'assets_summary?': 'boolean',
        'bookmark?': 'string',
        'page_size?': 'number.integer >= 1 & number.integer <= 250',
      }),
    )
    .output(
      type({ 'bookmark?': 'string | null', items: type(UserBusinessRoleBindingSchema).array() }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchBusinessesInvites: t.procedure
    .input(AuthRespondInvitesBodySchema)
    .output(RespondToInvitesResponseArraySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBusinessesBusinessIdAdAccountRequests: t.procedure
    .input(
      type({
        business_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
        'partner_id?': PinterestLibIntegerFormatTypeSchema,
        'request_ids?': type(PinterestLibIntegerFormatTypeSchema).array(),
        'statuses?': type(AgencyOwnedAdAccountRequestStatusSchema).array(),
        'request_direction?': AgencyOwnedAdAccountRequestDirectionSchema,
      }),
    )
    .output(type(AgencyOwnedAdAccountRequestSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBusinessesBusinessIdAdAccountRequestsAccept: t.procedure
    .input(
      type({
        business_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
        request_ids: type(type(PinterestLibIntegerFormatTypeSchema).array())
          .and(type('unknown[] >= 1'))
          .describe('A list of agency owned ad account request ids to accept.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBusinessesBusinessIdAdAccountRequestsReject: t.procedure
    .input(
      type({
        business_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
        request_ids: type(type(PinterestLibIntegerFormatTypeSchema).array())
          .and(type('unknown[] >= 1'))
          .describe('A list of agency owned ad account request ids to reject.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBusinessesBusinessIdAnalytics: t.procedure
    .input(
      type({
        business_id: PinterestLibIntegerFormatTypeSchema,
        rmn_account_scope: AssetSourceSchema,
        'metric_scope?': "'RMN_DEDICATED' | 'ALL_BUSINESS'",
        start_date: PinterestLibISO8601DateFormatSchema,
        end_date: PinterestLibISO8601DateFormatSchema,
        'objective_types?': type(type(MetricsObjectiveTypeSchema).array()).and(
          type('unknown[] >= 1'),
        ),
        'click_window_days?': "'DAYS_0' | 'DAYS_1' | 'DAYS_7' | 'DAYS_30' | 'DAYS_60'",
        'engagement_window_days?': "'DAYS_0' | 'DAYS_1' | 'DAYS_7' | 'DAYS_30' | 'DAYS_60'",
        'view_window_days?': "'DAYS_0' | 'DAYS_1' | 'DAYS_7' | 'DAYS_30' | 'DAYS_60'",
        'conversion_report_time?': "'TIME_OF_AD_ACTION' | 'TIME_OF_CONVERSION'",
        'campaign_summary_statuses?': type(type(MetricsCampaignSummaryStatusSchema).array()).and(
          type('unknown[] >= 1'),
        ),
        metrics: type(type(ReportingColumnSchema).array()).and(type('unknown[] >= 1')),
        'break_down_type?':
          "'PARTNER' | 'PINNER_LIST' | 'AD_ACCOUNT' | 'CAMPAIGN' | 'PIN' | 'AD_FORMAT'",
        'search_value?': 'string',
        'countries_filter?': type(CountrySchema).array(),
        'advertisers_exclude_filter?': type(PinterestLibIntegerFormatTypeSchema).array(),
        'advertiser_active_filter?': 'boolean',
        'partner_ids?': 'string',
      }),
    )
    .output(BusinessAnalyticsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBusinessesBusinessIdAnalyticsAggregatedTimeline: t.procedure
    .input(
      type({
        business_id: PinterestLibIntegerFormatTypeSchema,
        rmn_account_scope: AssetSourceSchema,
        'metric_scope?': "'RMN_DEDICATED' | 'ALL_BUSINESS'",
        start_date: PinterestLibISO8601DateFormatSchema,
        end_date: PinterestLibISO8601DateFormatSchema,
        'objective_types?': type(type(MetricsObjectiveTypeSchema).array()).and(
          type('unknown[] >= 1'),
        ),
        'click_window_days?': "'DAYS_0' | 'DAYS_1' | 'DAYS_7' | 'DAYS_30' | 'DAYS_60'",
        'engagement_window_days?': "'DAYS_0' | 'DAYS_1' | 'DAYS_7' | 'DAYS_30' | 'DAYS_60'",
        'view_window_days?': "'DAYS_0' | 'DAYS_1' | 'DAYS_7' | 'DAYS_30' | 'DAYS_60'",
        'conversion_report_time?': "'TIME_OF_AD_ACTION' | 'TIME_OF_CONVERSION'",
        'campaign_summary_statuses?': type(type(MetricsCampaignSummaryStatusSchema).array()).and(
          type('unknown[] >= 1'),
        ),
        'break_down_type?': "'PARTNER' | 'AD_ACCOUNT'",
        metrics: type(type(ReportingColumnSchema).array()).and(type('1 <= unknown[] <= 2')),
        granularity: GranularitySchema,
      }),
    )
    .output(BusinessAggregatedTimelineAnalyticsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBusinessesBusinessIdAssetGroups: t.procedure
    .input(
      type({
        business_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
        'asset_group?': AssetGroupBindingSchema,
        asset_group_description: type('string').describe('Asset group description.'),
        asset_group_name: type('string').describe('Asset Group name.'),
        asset_group_types: AssetGroupTypesCreateSchema.describe('Asset group types.'),
      }),
    )
    .output(AssetGroupInputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBusinessesBusinessIdAssetGroups: t.procedure
    .input(
      type({
        business_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
        asset_groups_to_delete: type(type(PinterestLibIntegerFormatTypeSchema).array()).and(
          type('1 <= unknown[] <= 50'),
        ),
      }),
    )
    .output(AssetGroupDeletionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchBusinessesBusinessIdAssetGroups: t.procedure
    .input(
      type({
        business_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
        'asset_groups_to_update?': type(AssetGroupUpdateItemReadOrUpdateItemSchema)
          .array()
          .describe('A list of asset groups and the data that will be used to update them.'),
        'exceptions?': type(AssetGroupUpdateErrorSchema)
          .array()
          .describe(
            'A list of errors associated with the asset groups. Will be returned if there is an error.',
          ),
        'updated_asset_groups?': type(AssetGroupBindingSchema)
          .array()
          .describe('A list of successfully edited asset groups.'),
      }),
    )
    .output(AssetGroupModificationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBusinessesBusinessIdAssets: t.procedure
    .input(
      type({
        business_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
        'permissions?': type(PermissionsWithOwnerSchema).array(),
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
        'start_index?': 'number.integer >= 0',
        'sort_by?': AssetSortBySchema,
        'sort_ascending?': 'boolean',
        'search_by?': AssetSearchBySchema,
        'search_value?': 'string',
        'bookmark?': 'string',
        'page_size?': 'number.integer >= 1 & number.integer <= 250',
      }),
    )
    .output(BusinessAssetsGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBusinessesBusinessIdAssetsAssetIdMembers: t.procedure
    .input(
      type({
        business_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
        asset_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
        'start_index?': 'number.integer >= 0',
        'fetch_system_users?': 'boolean',
        'bookmark?': 'string',
        'page_size?': 'number.integer >= 1 & number.integer <= 250',
      }),
    )
    .output(
      type({ 'bookmark?': 'string | null', items: type(UserSingleAssetBindingSchema).array() }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBusinessesBusinessIdAssetsAssetIdPartners: t.procedure
    .input(
      type({
        business_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
        asset_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
        'start_index?': 'number.integer >= 0',
        'bookmark?': 'string',
        'page_size?': 'number.integer >= 1 & number.integer <= 250',
      }),
    )
    .output(
      type({ 'bookmark?': 'string | null', items: type(UserSingleAssetBindingSchema).array() }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBusinessesBusinessIdAudiences: t.procedure
    .input(
      type({
        business_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
        'order?': OrderSchema,
        'bookmark?': 'string',
        'page_size?': 'number.integer >= 1 & number.integer <= 250',
      }),
    )
    .output(type({ 'bookmark?': 'string | null', items: type(AudienceSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchBusinessesBusinessIdAudiencesAdAccountsShared: t.procedure
    .input(
      type({
        business_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
        audience_id: PinterestLibIntegerFormatTypeSchema.describe(
          'Unique identifier of an audience',
        ),
        operation_type: OperationTypeSchema,
        recipient_account_ids: type(PinterestLibIntegerFormatTypeSchema)
          .array()
          .describe(
            'Ad account IDs to share with or revoke from (request) / that received the audience (response).',
          ),
      }),
    )
    .output(BusinessToAdAccountSharedAudienceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchBusinessesBusinessIdAudiencesBusinessesShared: t.procedure
    .input(
      type({
        business_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
        audience_id: PinterestLibIntegerFormatTypeSchema.describe(
          'Unique identifier of an audience',
        ),
        operation_type: OperationTypeSchema,
        recipient_business_ids: type(PinterestLibIntegerFormatTypeSchema)
          .array()
          .describe(
            'Business IDs to share with or revoke from (request) / that received the audience (response).',
          ),
      }),
    )
    .output(BusinessToBusinessSharedAudienceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBusinessesBusinessIdAudiencesSharedAccounts: t.procedure
    .input(
      type({
        business_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
        audience_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        account_type: AudienceAccountTypeSchema,
        'bookmark?': 'string',
        'page_size?': 'number.integer >= 1 & number.integer <= 250',
      }),
    )
    .output(
      type({ 'bookmark?': 'string | null', items: type(SharedAudienceAccountSchema).array() }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBusinessesBusinessIdInvites: t.procedure
    .input(
      type({
        business_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character')),
        'assets_summary?': 'boolean',
        'is_member?': 'boolean',
        'invite_status?': type(type(InviteFilterStatusSchema).array()).and(type('unknown[] >= 1')),
        'invite_type?': InviteTypeSchema,
        'bookmark?': 'string',
        'page_size?': 'number.integer >= 1 & number.integer <= 250',
      }),
    )
    .output(type({ 'bookmark?': 'string | null', items: type(InviteResponseSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBusinessesBusinessIdInvites: t.procedure
    .input(
      type({
        business_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character')),
        business_role: BusinessRoleForInviteSchema,
        invite_type: InviteTypeSchema,
        'members?': type('string[]')
          .and(type('1 <= unknown[] <= 50'))
          .describe(
            'A list of usernames, emails, or a mix of them. Should be used if invite_type is MEMBER_INVITE',
          ),
        'partners?': type(type(BusinessInviteOrPartnerIdSchema).array())
          .and(type('1 <= unknown[] <= 50'))
          .describe(
            'A list of partner_id. Should be used if invite_type is PARTNER_INVITE or PARTNER_REQUEST',
          ),
      }),
    )
    .output(CreateInvitesResultsResponseArraySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBusinessesBusinessIdInvites: t.procedure
    .input(
      type({
        business_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character')),
        invite_ids: type(type(BusinessInviteOrPartnerIdSchema).array())
          .and(type('1 <= unknown[] <= 50'))
          .describe('A list of invite/request ids to cancel.'),
      }),
    )
    .output(CancelInvitesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBusinessesBusinessIdInvitesAssetsAccess: t.procedure
    .input(
      type({
        business_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
        invites: type(type(CreateAssetInvitesRequestItemSchema).array()).and(
          type('1 <= unknown[] <= 50'),
        ),
      }),
    )
    .output(UpdateInvitesResultsResponseArraySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBusinessesBusinessIdMembers: t.procedure
    .input(
      type({
        business_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
        'fetch_system_users?': 'boolean',
        'assets_summary?': 'boolean',
        'business_roles?': type(MemberBusinessRoleSchema).array(),
        'member_ids?': type('string').narrow(
          (data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'),
        ),
        'start_index?': 'number.integer >= 0',
        'bookmark?': 'string',
        'page_size?': 'number.integer >= 1 & number.integer <= 250',
      }),
    )
    .output(
      type({ 'bookmark?': 'string | null', items: type(UserBusinessRoleBindingSchema).array() }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBusinessesBusinessIdMembers: t.procedure
    .input(
      type({
        business_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
        members: type(type(DeleteBusinessMembershipMemberSchema).array()).and(
          type('1 <= unknown[] <= 50'),
        ),
      }),
    )
    .output(type({ 'deleted_members?': type(PinterestLibIntegerFormatTypeSchema).array() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchBusinessesBusinessIdMembers: t.procedure
    .input(
      type({
        business_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
        body: UpdateBusinessMembershipsBodySchema,
      }),
    )
    .output(UpdateBusinessMembershipsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBusinessesBusinessIdMembersAssetsAccess: t.procedure
    .input(
      type({
        business_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
        accesses: type(type(DeleteMemberAssetAccessItemSchema).array())
          .and(type('1 <= unknown[] <= 100'))
          .describe('List of members asset access to be deleted'),
      }),
    )
    .output(DeleteMemberAccessResultsResponseArraySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchBusinessesBusinessIdMembersAssetsAccess: t.procedure
    .input(
      type({
        business_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
        'accesses?': type(type(UpdateMemberAssetAccessItemSchema).array())
          .and(type('1 <= unknown[] <= 50'))
          .describe('List of member asset accesses to assign or update.'),
      }),
    )
    .output(UpdateMemberAssetsResultsResponseArraySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBusinessesBusinessIdMembersMemberIdAssets: t.procedure
    .input(
      type({
        business_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
        member_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
        'asset_type?':
          "'AD_ACCOUNT' | 'PROFILE' | 'ASSET_GROUP' | 'CATALOG' | 'CONSUMER' | 'CONVERSION_TAG'",
        'start_index?': 'number.integer >= 0',
        'sort_by?': AssetSortBySchema,
        'sort_ascending?': 'boolean',
        'search_by?': AssetSearchBySchema,
        'search_value?': 'string',
        'asset_permission_type?': AssetPermissionTypeSchema,
        'ad_account_statuses?': type(NonDraftEntityStatusSchema).array(),
        'bookmark?': 'string',
        'page_size?': 'number.integer >= 1 & number.integer <= 250',
      }),
    )
    .output(BusinessMemberAssetsGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBusinessesBusinessIdPartners: t.procedure
    .input(
      type({
        business_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
        'assets_summary?': 'boolean',
        'partner_type?': PartnerTypeSchema,
        'partner_ids?': type('string').narrow(
          (data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'),
        ),
        'start_index?': 'number.integer >= 0',
        'sort_ascending?': 'boolean',
        'business_partner_type?': BusinessPartnerTypeSchema,
        'bookmark?': 'string',
        'page_size?': 'number.integer >= 1 & number.integer <= 250',
      }),
    )
    .output(BusinessPartnersGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBusinessesBusinessIdPartners: t.procedure
    .input(
      type({
        business_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
        partner_ids: type(type(BusinessPartnerIdTypeSchema).array())
          .and(type('1 <= unknown[] <= 50'))
          .describe('A list of partner ids to be deleted'),
        'partner_type?': type(NullablePartnerTypeSchema).or('null'),
      }),
    )
    .output(DeleteBusinessPartnersSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBusinessesBusinessIdPartnersAssets: t.procedure
    .input(
      type({
        business_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
        accesses: type(type(DeletePartnerAssetAccessItemSchema).array())
          .and(type('1 <= unknown[] <= 50'))
          .describe('List of partner asset accesses to delete.'),
      }),
    )
    .output(DeletePartnerAssetAccessResultsResponseArraySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchBusinessesBusinessIdPartnersAssets: t.procedure
    .input(
      type({
        business_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
        accesses: type(type(UpdatePartnerAssetAccessItemSchema).array())
          .and(type('1 <= unknown[] <= 50'))
          .describe('List of partner asset accesses to assign or update.'),
      }),
    )
    .output(UpdatePartnerAssetsResultsResponseArraySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBusinessesBusinessIdPartnersPartnerIdAdAccountRequest: t.procedure
    .input(
      type({
        business_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
        partner_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
        business_id_to_permissions: type({
          '[string]': type(AgencyOwnedAdAccountPermissionSchema).array(),
        }).describe('Business id to permissions mapping.'),
        country: type('string').describe('Ad account country.'),
        'currency?': CurrencySchema.describe(
          'Ad account currency. Defaults to the default currency of the ad account country when omitted.',
        ),
        name: type('string').describe('Ad account name.'),
      }),
    )
    .output(AgencyOwnedPartnerAdAccountRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBusinessesBusinessIdPartnersPartnerIdAdAccountRequestsAgencyOwnedAdAccountRequestId:
    t.procedure
      .input(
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
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchBusinessesBusinessIdPartnersPartnerIdAdAccountRequestsAgencyOwnedAdAccountRequestId:
    t.procedure
      .input(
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
          'business_id_to_permissions?': type({
            '[string]': type(AgencyOwnedAdAccountPermissionSchema).array(),
          }).describe('Business id to permissions mapping.'),
          'business_request_status?': AgencyOwnedAdAccountRequestStatusSchema.describe(
            'New status for the request. If set to PENDING, the invite will be resent.',
          ),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getBusinessesBusinessIdPartnersPartnerIdAssets: t.procedure
    .input(
      type({
        business_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
        partner_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
        'partner_type?': "'INTERNAL' | 'EXTERNAL'",
        'asset_type?':
          "'AD_ACCOUNT' | 'PROFILE' | 'ASSET_GROUP' | 'PINNER_LIST' | 'CONVERSION_TAG' | 'CATALOG' | 'CONSUMER' | 'CONVERSION_SEGMENT'",
        'start_index?': 'number.integer >= 0',
        'sort_by?': AssetSortBySchema,
        'sort_ascending?': 'boolean',
        'search_by?': AssetSearchBySchema,
        'search_value?': 'string',
        'bookmark?': 'string',
        'page_size?': 'number.integer >= 1 & number.integer <= 250',
      }),
    )
    .output(type({ 'bookmark?': 'string | null', items: type(BaseBusinessAssetsSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBusinessesBusinessIdRequestsAssetsAccess: t.procedure
    .input(
      type({
        business_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
        asset_requests: type(type(CreateAssetAccessRequestItemSchema).array()).and(
          type('1 <= unknown[] <= 100'),
        ),
      }),
    )
    .output(CreateAssetAccessRequestResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBusinessesBusinessIdRmnContractsContractId: t.procedure
    .input(
      type({
        contract_id: PinterestLibIntegerFormatTypeSchema,
        business_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
        'client_business_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character')),
      }),
    )
    .output(RmnBillingContractSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchBusinessesBusinessIdRmnContractsContractIdProcess: t.procedure
    .input(
      type({
        business_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
        contract_id: type('string').and(/^\d+$/),
        'client_business_id?': type('string')
          .and(/^\d+$/)
          .describe('Client business ID the user is acting on behalf of'),
        'language?': type('string')
          .and(/^[a-zA-Z]{2}$/)
          .describe('The language of the RMN contract being accepted'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBusinessesBusinessIdRmnPartnersPartnerIdAllowedDomains: t.procedure
    .input(
      type({
        business_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
        partner_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
        partner_type: PartnerTypeSchema,
        'acting_business_id?': type('string').and(/^\d+$/),
      }),
    )
    .output(AllowedDomainsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBusinessesBusinessIdRmnPartnersPartnerIdContractsHistory: t.procedure
    .input(
      type({
        business_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
        partner_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
        'partner_type?': PartnerTypeSchema,
        'client_business_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character')),
      }),
    )
    .output(type(RmnBillingContractHistoryEntrySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBusinessesBusinessIdRmnPartnersPartnerIdInvite: t.procedure
    .input(
      type({
        business_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character')),
        partner_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character')),
        'brand_invite_details?': BrandInviteDetailsCreateSchema.describe(
          'Details supplied only when the Brand creates an invite to an RMN. Do not provide this object when the RMN creates an invite to a Brand.',
        ),
        'rmn_invite_details?': RmnInviteDetailsCreateSchema.describe(
          'Details supplied only when the RMN creates an invite to a Brand. Do not provide this object when the Brand creates an invite to an RMN.',
        ),
      }),
    )
    .output(RmnPartnershipInviteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchBusinessesBusinessIdSystemUsersSystemUserId: t.procedure
    .input(
      type({
        business_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
        system_user_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
        name: type('string').describe('New system user name'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
