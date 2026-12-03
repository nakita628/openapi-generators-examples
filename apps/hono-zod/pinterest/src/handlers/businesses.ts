import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  AgencyOwnedAdAccountRequestAcceptanceCreateSchema,
  AgencyOwnedAdAccountRequestChangesUpdateSchema,
  AgencyOwnedAdAccountRequestDirectionSchema,
  AgencyOwnedAdAccountRequestRejectionCreateSchema,
  AgencyOwnedAdAccountRequestStatusSchema,
  AgencyOwnedPartnerAdAccountRequestCreateSchema,
  AssetGroupDeletionDeleteSchema,
  AssetGroupInputCreateSchema,
  AssetGroupModificationReadOrUpdateSchema,
  AssetPermissionTypeSchema,
  AssetSearchBySchema,
  AssetSortBySchema,
  AssetSourceSchema,
  AudienceAccountTypeSchema,
  AuthRespondInvitesBodySchema,
  BusinessMembersAssetAccessDeleteBodySchema,
  BusinessPartnerTypeSchema,
  BusinessToAdAccountSharedAudienceUpdateWithRequiredBodySchema,
  BusinessToBusinessSharedAudienceUpdateWithRequiredBodySchema,
  CancelInvitesRequestSchema,
  CountrySchema,
  CreateAssetAccessRequestBodySchema,
  CreateAssetInvitesRequestSchema,
  CreateMembershipOrPartnershipInvitesBodySchema,
  DeleteBusinessMembershipBodySchema,
  DeleteBusinessPartnersDeleteSchema,
  DeletePartnerAssetAccessBodySchema,
  GranularitySchema,
  InviteFilterStatusSchema,
  InviteTypeSchema,
  MemberBusinessRoleSchema,
  MetricsCampaignSummaryStatusSchema,
  MetricsObjectiveTypeSchema,
  NonDraftEntityStatusSchema,
  OrderSchema,
  PartnerTypeSchema,
  PermissionsWithOwnerSchema,
  PinterestLibISO8601DateFormatSchema,
  PinterestLibIntegerFormatTypeSchema,
  ReportingColumnSchema,
  RmnBillingContractAcceptanceUpdateSchema,
  RmnPartnershipInviteCreateSchema,
  SystemUserUpdateWithRequiredBodySchema,
  UpdateBusinessMembershipsBodySchema,
  UpdateMemberAssetAccessBodySchema,
  UpdatePartnerAssetAccessBodySchema,
} from '../components'

export const businessesHandler = new Hono()
  .get(
    '/businesses/employers',
    sValidator(
      'query',
      z.object({
        assets_summary: z.stringbool().default(true).exactOptional(),
        bookmark: z.string().exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(25)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch('/businesses/invites', sValidator('json', AuthRespondInvitesBodySchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/businesses/:business_id/ad_account_requests',
    sValidator('param', z.object({ business_id: z.string().regex(/^\d+$/).min(1).max(20) })),
    sValidator(
      'query',
      z.object({
        partner_id: PinterestLibIntegerFormatTypeSchema.exactOptional(),
        request_ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(PinterestLibIntegerFormatTypeSchema),
          )
          .exactOptional(),
        statuses: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(AgencyOwnedAdAccountRequestStatusSchema),
          )
          .exactOptional(),
        request_direction:
          AgencyOwnedAdAccountRequestDirectionSchema.default('ALL').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/businesses/:business_id/ad_account_requests/accept',
    sValidator('param', z.object({ business_id: z.string().regex(/^\d+$/).min(1).max(20) })),
    sValidator('json', AgencyOwnedAdAccountRequestAcceptanceCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/businesses/:business_id/ad_account_requests/reject',
    sValidator('param', z.object({ business_id: z.string().regex(/^\d+$/).min(1).max(20) })),
    sValidator('json', AgencyOwnedAdAccountRequestRejectionCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/businesses/:business_id/analytics',
    sValidator('param', z.object({ business_id: PinterestLibIntegerFormatTypeSchema })),
    sValidator(
      'query',
      z.object({
        rmn_account_scope: AssetSourceSchema,
        metric_scope: z
          .enum(['RMN_DEDICATED', 'ALL_BUSINESS'])
          .default('RMN_DEDICATED')
          .exactOptional(),
        start_date: PinterestLibISO8601DateFormatSchema,
        end_date: PinterestLibISO8601DateFormatSchema,
        objective_types: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(MetricsObjectiveTypeSchema).min(1),
          )
          .exactOptional(),
        click_window_days: z
          .enum(['DAYS_0', 'DAYS_1', 'DAYS_7', 'DAYS_30', 'DAYS_60'])
          .default('DAYS_30')
          .exactOptional(),
        engagement_window_days: z
          .enum(['DAYS_0', 'DAYS_1', 'DAYS_7', 'DAYS_30', 'DAYS_60'])
          .default('DAYS_30')
          .exactOptional(),
        view_window_days: z
          .enum(['DAYS_0', 'DAYS_1', 'DAYS_7', 'DAYS_30', 'DAYS_60'])
          .default('DAYS_1')
          .exactOptional(),
        conversion_report_time: z
          .enum(['TIME_OF_AD_ACTION', 'TIME_OF_CONVERSION'])
          .default('TIME_OF_AD_ACTION')
          .exactOptional(),
        campaign_summary_statuses: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(MetricsCampaignSummaryStatusSchema).min(1),
          )
          .exactOptional(),
        metrics: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(ReportingColumnSchema).min(1),
        ),
        break_down_type: z
          .enum(['PARTNER', 'PINNER_LIST', 'AD_ACCOUNT', 'CAMPAIGN', 'PIN', 'AD_FORMAT'])
          .default('AD_ACCOUNT')
          .exactOptional(),
        search_value: z.string().exactOptional(),
        countries_filter: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(CountrySchema),
          )
          .exactOptional(),
        advertisers_exclude_filter: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(PinterestLibIntegerFormatTypeSchema),
          )
          .exactOptional(),
        advertiser_active_filter: z.stringbool().exactOptional(),
        partner_ids: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/businesses/:business_id/analytics/aggregated_timeline',
    sValidator('param', z.object({ business_id: PinterestLibIntegerFormatTypeSchema })),
    sValidator(
      'query',
      z.object({
        rmn_account_scope: AssetSourceSchema,
        metric_scope: z
          .enum(['RMN_DEDICATED', 'ALL_BUSINESS'])
          .default('RMN_DEDICATED')
          .exactOptional(),
        start_date: PinterestLibISO8601DateFormatSchema,
        end_date: PinterestLibISO8601DateFormatSchema,
        objective_types: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(MetricsObjectiveTypeSchema).min(1),
          )
          .exactOptional(),
        click_window_days: z
          .enum(['DAYS_0', 'DAYS_1', 'DAYS_7', 'DAYS_30', 'DAYS_60'])
          .default('DAYS_30')
          .exactOptional(),
        engagement_window_days: z
          .enum(['DAYS_0', 'DAYS_1', 'DAYS_7', 'DAYS_30', 'DAYS_60'])
          .default('DAYS_30')
          .exactOptional(),
        view_window_days: z
          .enum(['DAYS_0', 'DAYS_1', 'DAYS_7', 'DAYS_30', 'DAYS_60'])
          .default('DAYS_1')
          .exactOptional(),
        conversion_report_time: z
          .enum(['TIME_OF_AD_ACTION', 'TIME_OF_CONVERSION'])
          .default('TIME_OF_AD_ACTION')
          .exactOptional(),
        campaign_summary_statuses: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(MetricsCampaignSummaryStatusSchema).min(1),
          )
          .exactOptional(),
        break_down_type: z.enum(['PARTNER', 'AD_ACCOUNT']).default('PARTNER').exactOptional(),
        metrics: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(ReportingColumnSchema).min(1).max(2),
        ),
        granularity: GranularitySchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/businesses/:business_id/asset_groups',
    sValidator('param', z.object({ business_id: z.string().regex(/^\d+$/).min(1).max(20) })),
    sValidator('json', AssetGroupInputCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/businesses/:business_id/asset_groups',
    sValidator('param', z.object({ business_id: z.string().regex(/^\d+$/).min(1).max(20) })),
    sValidator('json', AssetGroupDeletionDeleteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/businesses/:business_id/asset_groups',
    sValidator('param', z.object({ business_id: z.string().regex(/^\d+$/).min(1).max(20) })),
    sValidator('json', AssetGroupModificationReadOrUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/businesses/:business_id/assets',
    sValidator('param', z.object({ business_id: z.string().regex(/^\d+$/).min(1).max(20) })),
    sValidator(
      'query',
      z.object({
        permissions: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(PermissionsWithOwnerSchema),
          )
          .exactOptional(),
        child_asset_id: z.string().regex(/^\d+$/).min(1).max(20).exactOptional(),
        asset_group_id: z.string().regex(/^\d+$/).min(1).max(20).exactOptional(),
        asset_type: z
          .enum([
            'AD_ACCOUNT',
            'PROFILE',
            'ASSET_GROUP',
            'PINNER_LIST',
            'CONVERSION_TAG',
            'CATALOG',
            'CONSUMER',
            'CONVERSION_SEGMENT',
          ])
          .default('AD_ACCOUNT')
          .exactOptional(),
        start_index: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        sort_by: AssetSortBySchema.exactOptional(),
        sort_ascending: z.stringbool().default(true).exactOptional(),
        search_by: AssetSearchBySchema.exactOptional(),
        search_value: z.string().exactOptional(),
        bookmark: z.string().exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(25)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/businesses/:business_id/assets/:asset_id/members',
    sValidator(
      'param',
      z.object({
        business_id: z.string().regex(/^\d+$/).min(1).max(20),
        asset_id: z.string().regex(/^\d+$/).min(1).max(20),
      }),
    ),
    sValidator(
      'query',
      z.object({
        start_index: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        fetch_system_users: z.stringbool().default(false).exactOptional(),
        bookmark: z.string().exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(25)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/businesses/:business_id/assets/:asset_id/partners',
    sValidator(
      'param',
      z.object({
        business_id: z.string().regex(/^\d+$/).min(1).max(20),
        asset_id: z.string().regex(/^\d+$/).min(1).max(20),
      }),
    ),
    sValidator(
      'query',
      z.object({
        start_index: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        bookmark: z.string().exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(25)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/businesses/:business_id/audiences',
    sValidator('param', z.object({ business_id: z.string().regex(/^\d+$/).min(1).max(20) })),
    sValidator(
      'query',
      z.object({
        order: OrderSchema.exactOptional(),
        bookmark: z.string().exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(25)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/businesses/:business_id/audiences/ad_accounts/shared',
    sValidator('param', z.object({ business_id: z.string().regex(/^\d+$/).min(1).max(20) })),
    sValidator('json', BusinessToAdAccountSharedAudienceUpdateWithRequiredBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/businesses/:business_id/audiences/businesses/shared',
    sValidator('param', z.object({ business_id: z.string().regex(/^\d+$/).min(1).max(20) })),
    sValidator('json', BusinessToBusinessSharedAudienceUpdateWithRequiredBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/businesses/:business_id/audiences/shared/accounts',
    sValidator('param', z.object({ business_id: z.string().regex(/^\d+$/).min(1).max(20) })),
    sValidator(
      'query',
      z.object({
        audience_id: z.string().regex(/^\d+$/).max(18),
        account_type: AudienceAccountTypeSchema.default('AD_ACCOUNT'),
        bookmark: z.string().exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(25)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/businesses/:business_id/invites',
    sValidator('param', z.object({ business_id: z.string().regex(/^\d+$/).min(1) })),
    sValidator(
      'query',
      z.object({
        assets_summary: z.stringbool().default(false).exactOptional(),
        is_member: z.stringbool().default(true).exactOptional(),
        invite_status: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(InviteFilterStatusSchema).min(1),
          )
          .exactOptional(),
        invite_type: InviteTypeSchema.exactOptional(),
        bookmark: z.string().exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(25)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/businesses/:business_id/invites',
    sValidator('param', z.object({ business_id: z.string().regex(/^\d+$/).min(1) })),
    sValidator('json', CreateMembershipOrPartnershipInvitesBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/businesses/:business_id/invites',
    sValidator('param', z.object({ business_id: z.string().regex(/^\d+$/).min(1) })),
    sValidator('json', CancelInvitesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/businesses/:business_id/invites/assets/access',
    sValidator('param', z.object({ business_id: z.string().regex(/^\d+$/).min(1).max(20) })),
    sValidator('json', CreateAssetInvitesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/businesses/:business_id/members',
    sValidator('param', z.object({ business_id: z.string().regex(/^\d+$/).min(1).max(20) })),
    sValidator(
      'query',
      z.object({
        fetch_system_users: z.stringbool().default(false).exactOptional(),
        assets_summary: z.stringbool().default(false).exactOptional(),
        business_roles: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(MemberBusinessRoleSchema),
          )
          .exactOptional(),
        member_ids: z.string().max(500).exactOptional(),
        start_index: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        bookmark: z.string().exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(25)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/businesses/:business_id/members',
    sValidator('param', z.object({ business_id: z.string().regex(/^\d+$/).min(1).max(20) })),
    sValidator('json', DeleteBusinessMembershipBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/businesses/:business_id/members',
    sValidator('param', z.object({ business_id: z.string().regex(/^\d+$/).min(1).max(20) })),
    sValidator('json', UpdateBusinessMembershipsBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/businesses/:business_id/members/assets/access',
    sValidator('param', z.object({ business_id: z.string().regex(/^\d+$/).min(1).max(20) })),
    sValidator('json', BusinessMembersAssetAccessDeleteBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/businesses/:business_id/members/assets/access',
    sValidator('param', z.object({ business_id: z.string().regex(/^\d+$/).min(1).max(20) })),
    sValidator('json', UpdateMemberAssetAccessBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/businesses/:business_id/members/:member_id/assets',
    sValidator(
      'param',
      z.object({
        business_id: z.string().regex(/^\d+$/).min(1).max(20),
        member_id: z.string().regex(/^\d+$/).min(1).max(20),
      }),
    ),
    sValidator(
      'query',
      z.object({
        asset_type: z
          .enum(['AD_ACCOUNT', 'PROFILE', 'ASSET_GROUP', 'CATALOG', 'CONSUMER', 'CONVERSION_TAG'])
          .default('AD_ACCOUNT')
          .exactOptional(),
        start_index: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        sort_by: AssetSortBySchema.exactOptional(),
        sort_ascending: z.stringbool().default(true).exactOptional(),
        search_by: AssetSearchBySchema.exactOptional(),
        search_value: z.string().exactOptional(),
        asset_permission_type: AssetPermissionTypeSchema.exactOptional(),
        ad_account_statuses: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(NonDraftEntityStatusSchema),
          )
          .exactOptional(),
        bookmark: z.string().exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(25)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/businesses/:business_id/partners',
    sValidator('param', z.object({ business_id: z.string().regex(/^\d+$/).min(1).max(20) })),
    sValidator(
      'query',
      z.object({
        assets_summary: z.stringbool().default(false).exactOptional(),
        partner_type: PartnerTypeSchema.exactOptional(),
        partner_ids: z.string().max(500).exactOptional(),
        start_index: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        sort_ascending: z.stringbool().exactOptional(),
        business_partner_type: BusinessPartnerTypeSchema.exactOptional(),
        bookmark: z.string().exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(25)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/businesses/:business_id/partners',
    sValidator('param', z.object({ business_id: z.string().regex(/^\d+$/).min(1).max(20) })),
    sValidator('json', DeleteBusinessPartnersDeleteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/businesses/:business_id/partners/assets',
    sValidator('param', z.object({ business_id: z.string().regex(/^\d+$/).min(1).max(20) })),
    sValidator('json', DeletePartnerAssetAccessBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/businesses/:business_id/partners/assets',
    sValidator('param', z.object({ business_id: z.string().regex(/^\d+$/).min(1).max(20) })),
    sValidator('json', UpdatePartnerAssetAccessBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/businesses/:business_id/partners/:partner_id/ad_account_request',
    sValidator(
      'param',
      z.object({
        business_id: z.string().regex(/^\d+$/).min(1).max(20),
        partner_id: z.string().regex(/^\d+$/).min(1).max(20),
      }),
    ),
    sValidator('json', AgencyOwnedPartnerAdAccountRequestCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/businesses/:business_id/partners/:partner_id/ad_account_requests/:agency_owned_ad_account_request_id',
    sValidator(
      'param',
      z.object({
        business_id: z.string().regex(/^\d+$/).min(1).max(20),
        partner_id: z.string().regex(/^\d+$/).min(1).max(20),
        agency_owned_ad_account_request_id: PinterestLibIntegerFormatTypeSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/businesses/:business_id/partners/:partner_id/ad_account_requests/:agency_owned_ad_account_request_id',
    sValidator(
      'param',
      z.object({
        business_id: z.string().regex(/^\d+$/).min(1).max(20),
        partner_id: z.string().regex(/^\d+$/).min(1).max(20),
        agency_owned_ad_account_request_id: PinterestLibIntegerFormatTypeSchema,
      }),
    ),
    sValidator('json', AgencyOwnedAdAccountRequestChangesUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/businesses/:business_id/partners/:partner_id/assets',
    sValidator(
      'param',
      z.object({
        business_id: z.string().regex(/^\d+$/).min(1).max(20),
        partner_id: z.string().regex(/^\d+$/).min(1).max(20),
      }),
    ),
    sValidator(
      'query',
      z.object({
        partner_type: z.enum(['INTERNAL', 'EXTERNAL']).default('INTERNAL').exactOptional(),
        asset_type: z
          .enum([
            'AD_ACCOUNT',
            'PROFILE',
            'ASSET_GROUP',
            'PINNER_LIST',
            'CONVERSION_TAG',
            'CATALOG',
            'CONSUMER',
            'CONVERSION_SEGMENT',
          ])
          .default('AD_ACCOUNT')
          .exactOptional(),
        start_index: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        sort_by: AssetSortBySchema.exactOptional(),
        sort_ascending: z.stringbool().default(true).exactOptional(),
        search_by: AssetSearchBySchema.exactOptional(),
        search_value: z.string().exactOptional(),
        bookmark: z.string().exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(25)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/businesses/:business_id/requests/assets/access',
    sValidator('param', z.object({ business_id: z.string().regex(/^\d+$/).min(1).max(20) })),
    sValidator('json', CreateAssetAccessRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/businesses/:business_id/rmn/contracts/:contract_id',
    sValidator(
      'param',
      z.object({
        contract_id: PinterestLibIntegerFormatTypeSchema,
        business_id: z.string().regex(/^\d+$/).min(1).max(20),
      }),
    ),
    sValidator(
      'query',
      z.object({ client_business_id: z.string().regex(/^\d+$/).min(1).exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/businesses/:business_id/rmn/contracts/:contract_id/process',
    sValidator(
      'param',
      z.object({
        business_id: z.string().regex(/^\d+$/).min(1).max(20),
        contract_id: z.string().regex(/^\d+$/),
      }),
    ),
    sValidator('json', RmnBillingContractAcceptanceUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/businesses/:business_id/rmn/partners/:partner_id/allowed_domains',
    sValidator(
      'param',
      z.object({
        business_id: z.string().regex(/^\d+$/).min(1).max(20),
        partner_id: z.string().regex(/^\d+$/).min(1).max(20),
      }),
    ),
    sValidator(
      'query',
      z.object({
        partner_type: PartnerTypeSchema,
        acting_business_id: z.string().regex(/^\d+$/).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/businesses/:business_id/rmn/partners/:partner_id/contracts/history',
    sValidator(
      'param',
      z.object({
        business_id: z.string().regex(/^\d+$/).min(1).max(20),
        partner_id: z.string().regex(/^\d+$/).min(1).max(20),
      }),
    ),
    sValidator(
      'query',
      z.object({
        partner_type: PartnerTypeSchema.exactOptional(),
        client_business_id: z.string().regex(/^\d+$/).min(1).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/businesses/:business_id/rmn/partners/:partner_id/invite',
    sValidator(
      'param',
      z.object({
        business_id: z.string().regex(/^\d+$/).min(1),
        partner_id: z.string().regex(/^\d+$/).min(1),
      }),
    ),
    sValidator('json', RmnPartnershipInviteCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/businesses/:business_id/system_users/:system_user_id',
    sValidator(
      'param',
      z.object({
        business_id: z.string().regex(/^\d+$/).min(1).max(20),
        system_user_id: z.string().regex(/^\d+$/).min(1).max(20),
      }),
    ),
    sValidator('json', SystemUserUpdateWithRequiredBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
