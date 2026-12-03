import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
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
    tbValidator(
      'query',
      Type.Object({
        assets_summary: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'true',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        bookmark: Type.Optional(Type.String()),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 250,
              () => 'must be <= 250',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch('/businesses/invites', tbValidator('json', AuthRespondInvitesBodySchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/businesses/:business_id/ad_account_requests',
    tbValidator(
      'param',
      Type.Object({ business_id: Type.String({ pattern: '^\\d+$', minLength: 1, maxLength: 20 }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        partner_id: Type.Optional(PinterestLibIntegerFormatTypeSchema),
        request_ids: Type.Optional(Type.Array(PinterestLibIntegerFormatTypeSchema)),
        statuses: Type.Optional(Type.Array(AgencyOwnedAdAccountRequestStatusSchema)),
        request_direction: Type.Optional(
          Type.Intersect([AgencyOwnedAdAccountRequestDirectionSchema], { default: 'ALL' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/businesses/:business_id/ad_account_requests/accept',
    tbValidator(
      'param',
      Type.Object({ business_id: Type.String({ pattern: '^\\d+$', minLength: 1, maxLength: 20 }) }),
    ),
    tbValidator('json', AgencyOwnedAdAccountRequestAcceptanceCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/businesses/:business_id/ad_account_requests/reject',
    tbValidator(
      'param',
      Type.Object({ business_id: Type.String({ pattern: '^\\d+$', minLength: 1, maxLength: 20 }) }),
    ),
    tbValidator('json', AgencyOwnedAdAccountRequestRejectionCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/businesses/:business_id/analytics',
    tbValidator('param', Type.Object({ business_id: PinterestLibIntegerFormatTypeSchema })),
    tbValidator(
      'query',
      Type.Object({
        rmn_account_scope: AssetSourceSchema,
        metric_scope: Type.Optional(
          Type.Union([Type.Literal('RMN_DEDICATED'), Type.Literal('ALL_BUSINESS')], {
            default: 'RMN_DEDICATED',
          }),
        ),
        start_date: PinterestLibISO8601DateFormatSchema,
        end_date: PinterestLibISO8601DateFormatSchema,
        objective_types: Type.Optional(Type.Array(MetricsObjectiveTypeSchema, { minItems: 1 })),
        click_window_days: Type.Optional(
          Type.Union(
            [
              Type.Literal('DAYS_0'),
              Type.Literal('DAYS_1'),
              Type.Literal('DAYS_7'),
              Type.Literal('DAYS_30'),
              Type.Literal('DAYS_60'),
            ],
            { default: 'DAYS_30' },
          ),
        ),
        engagement_window_days: Type.Optional(
          Type.Union(
            [
              Type.Literal('DAYS_0'),
              Type.Literal('DAYS_1'),
              Type.Literal('DAYS_7'),
              Type.Literal('DAYS_30'),
              Type.Literal('DAYS_60'),
            ],
            { default: 'DAYS_30' },
          ),
        ),
        view_window_days: Type.Optional(
          Type.Union(
            [
              Type.Literal('DAYS_0'),
              Type.Literal('DAYS_1'),
              Type.Literal('DAYS_7'),
              Type.Literal('DAYS_30'),
              Type.Literal('DAYS_60'),
            ],
            { default: 'DAYS_1' },
          ),
        ),
        conversion_report_time: Type.Optional(
          Type.Union([Type.Literal('TIME_OF_AD_ACTION'), Type.Literal('TIME_OF_CONVERSION')], {
            default: 'TIME_OF_AD_ACTION',
          }),
        ),
        campaign_summary_statuses: Type.Optional(
          Type.Array(MetricsCampaignSummaryStatusSchema, { minItems: 1 }),
        ),
        metrics: Type.Array(ReportingColumnSchema, { minItems: 1 }),
        break_down_type: Type.Optional(
          Type.Union(
            [
              Type.Literal('PARTNER'),
              Type.Literal('PINNER_LIST'),
              Type.Literal('AD_ACCOUNT'),
              Type.Literal('CAMPAIGN'),
              Type.Literal('PIN'),
              Type.Literal('AD_FORMAT'),
            ],
            { default: 'AD_ACCOUNT' },
          ),
        ),
        search_value: Type.Optional(Type.String()),
        countries_filter: Type.Optional(Type.Array(CountrySchema)),
        advertisers_exclude_filter: Type.Optional(Type.Array(PinterestLibIntegerFormatTypeSchema)),
        advertiser_active_filter: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        partner_ids: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/businesses/:business_id/analytics/aggregated_timeline',
    tbValidator('param', Type.Object({ business_id: PinterestLibIntegerFormatTypeSchema })),
    tbValidator(
      'query',
      Type.Object({
        rmn_account_scope: AssetSourceSchema,
        metric_scope: Type.Optional(
          Type.Union([Type.Literal('RMN_DEDICATED'), Type.Literal('ALL_BUSINESS')], {
            default: 'RMN_DEDICATED',
          }),
        ),
        start_date: PinterestLibISO8601DateFormatSchema,
        end_date: PinterestLibISO8601DateFormatSchema,
        objective_types: Type.Optional(Type.Array(MetricsObjectiveTypeSchema, { minItems: 1 })),
        click_window_days: Type.Optional(
          Type.Union(
            [
              Type.Literal('DAYS_0'),
              Type.Literal('DAYS_1'),
              Type.Literal('DAYS_7'),
              Type.Literal('DAYS_30'),
              Type.Literal('DAYS_60'),
            ],
            { default: 'DAYS_30' },
          ),
        ),
        engagement_window_days: Type.Optional(
          Type.Union(
            [
              Type.Literal('DAYS_0'),
              Type.Literal('DAYS_1'),
              Type.Literal('DAYS_7'),
              Type.Literal('DAYS_30'),
              Type.Literal('DAYS_60'),
            ],
            { default: 'DAYS_30' },
          ),
        ),
        view_window_days: Type.Optional(
          Type.Union(
            [
              Type.Literal('DAYS_0'),
              Type.Literal('DAYS_1'),
              Type.Literal('DAYS_7'),
              Type.Literal('DAYS_30'),
              Type.Literal('DAYS_60'),
            ],
            { default: 'DAYS_1' },
          ),
        ),
        conversion_report_time: Type.Optional(
          Type.Union([Type.Literal('TIME_OF_AD_ACTION'), Type.Literal('TIME_OF_CONVERSION')], {
            default: 'TIME_OF_AD_ACTION',
          }),
        ),
        campaign_summary_statuses: Type.Optional(
          Type.Array(MetricsCampaignSummaryStatusSchema, { minItems: 1 }),
        ),
        break_down_type: Type.Optional(
          Type.Union([Type.Literal('PARTNER'), Type.Literal('AD_ACCOUNT')], { default: 'PARTNER' }),
        ),
        metrics: Type.Array(ReportingColumnSchema, { minItems: 1, maxItems: 2 }),
        granularity: GranularitySchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/businesses/:business_id/asset_groups',
    tbValidator(
      'param',
      Type.Object({ business_id: Type.String({ pattern: '^\\d+$', minLength: 1, maxLength: 20 }) }),
    ),
    tbValidator('json', AssetGroupInputCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/businesses/:business_id/asset_groups',
    tbValidator(
      'param',
      Type.Object({ business_id: Type.String({ pattern: '^\\d+$', minLength: 1, maxLength: 20 }) }),
    ),
    tbValidator('json', AssetGroupDeletionDeleteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/businesses/:business_id/asset_groups',
    tbValidator(
      'param',
      Type.Object({ business_id: Type.String({ pattern: '^\\d+$', minLength: 1, maxLength: 20 }) }),
    ),
    tbValidator('json', AssetGroupModificationReadOrUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/businesses/:business_id/assets',
    tbValidator(
      'param',
      Type.Object({ business_id: Type.String({ pattern: '^\\d+$', minLength: 1, maxLength: 20 }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        permissions: Type.Optional(Type.Array(PermissionsWithOwnerSchema)),
        child_asset_id: Type.Optional(
          Type.String({ pattern: '^\\d+$', minLength: 1, maxLength: 20 }),
        ),
        asset_group_id: Type.Optional(
          Type.String({ pattern: '^\\d+$', minLength: 1, maxLength: 20 }),
        ),
        asset_type: Type.Optional(
          Type.Union(
            [
              Type.Literal('AD_ACCOUNT'),
              Type.Literal('PROFILE'),
              Type.Literal('ASSET_GROUP'),
              Type.Literal('PINNER_LIST'),
              Type.Literal('CONVERSION_TAG'),
              Type.Literal('CATALOG'),
              Type.Literal('CONSUMER'),
              Type.Literal('CONVERSION_SEGMENT'),
            ],
            { default: 'AD_ACCOUNT' },
          ),
        ),
        start_index: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort_by: Type.Optional(AssetSortBySchema),
        sort_ascending: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'true',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        search_by: Type.Optional(AssetSearchBySchema),
        search_value: Type.Optional(Type.String()),
        bookmark: Type.Optional(Type.String()),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 250,
              () => 'must be <= 250',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/businesses/:business_id/assets/:asset_id/members',
    tbValidator(
      'param',
      Type.Object({
        business_id: Type.String({ pattern: '^\\d+$', minLength: 1, maxLength: 20 }),
        asset_id: Type.String({ pattern: '^\\d+$', minLength: 1, maxLength: 20 }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        start_index: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        fetch_system_users: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        bookmark: Type.Optional(Type.String()),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 250,
              () => 'must be <= 250',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/businesses/:business_id/assets/:asset_id/partners',
    tbValidator(
      'param',
      Type.Object({
        business_id: Type.String({ pattern: '^\\d+$', minLength: 1, maxLength: 20 }),
        asset_id: Type.String({ pattern: '^\\d+$', minLength: 1, maxLength: 20 }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        start_index: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        bookmark: Type.Optional(Type.String()),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 250,
              () => 'must be <= 250',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/businesses/:business_id/audiences',
    tbValidator(
      'param',
      Type.Object({ business_id: Type.String({ pattern: '^\\d+$', minLength: 1, maxLength: 20 }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        order: Type.Optional(OrderSchema),
        bookmark: Type.Optional(Type.String()),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 250,
              () => 'must be <= 250',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/businesses/:business_id/audiences/ad_accounts/shared',
    tbValidator(
      'param',
      Type.Object({ business_id: Type.String({ pattern: '^\\d+$', minLength: 1, maxLength: 20 }) }),
    ),
    tbValidator('json', BusinessToAdAccountSharedAudienceUpdateWithRequiredBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/businesses/:business_id/audiences/businesses/shared',
    tbValidator(
      'param',
      Type.Object({ business_id: Type.String({ pattern: '^\\d+$', minLength: 1, maxLength: 20 }) }),
    ),
    tbValidator('json', BusinessToBusinessSharedAudienceUpdateWithRequiredBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/businesses/:business_id/audiences/shared/accounts',
    tbValidator(
      'param',
      Type.Object({ business_id: Type.String({ pattern: '^\\d+$', minLength: 1, maxLength: 20 }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        audience_id: Type.String({ pattern: '^\\d+$', maxLength: 18 }),
        account_type: Type.Optional(
          Type.Intersect([AudienceAccountTypeSchema], { default: 'AD_ACCOUNT' }),
        ),
        bookmark: Type.Optional(Type.String()),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 250,
              () => 'must be <= 250',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/businesses/:business_id/invites',
    tbValidator(
      'param',
      Type.Object({ business_id: Type.String({ pattern: '^\\d+$', minLength: 1 }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        assets_summary: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        is_member: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'true',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        invite_status: Type.Optional(Type.Array(InviteFilterStatusSchema, { minItems: 1 })),
        invite_type: Type.Optional(InviteTypeSchema),
        bookmark: Type.Optional(Type.String()),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 250,
              () => 'must be <= 250',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/businesses/:business_id/invites',
    tbValidator(
      'param',
      Type.Object({ business_id: Type.String({ pattern: '^\\d+$', minLength: 1 }) }),
    ),
    tbValidator('json', CreateMembershipOrPartnershipInvitesBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/businesses/:business_id/invites',
    tbValidator(
      'param',
      Type.Object({ business_id: Type.String({ pattern: '^\\d+$', minLength: 1 }) }),
    ),
    tbValidator('json', CancelInvitesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/businesses/:business_id/invites/assets/access',
    tbValidator(
      'param',
      Type.Object({ business_id: Type.String({ pattern: '^\\d+$', minLength: 1, maxLength: 20 }) }),
    ),
    tbValidator('json', CreateAssetInvitesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/businesses/:business_id/members',
    tbValidator(
      'param',
      Type.Object({ business_id: Type.String({ pattern: '^\\d+$', minLength: 1, maxLength: 20 }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        fetch_system_users: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        assets_summary: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        business_roles: Type.Optional(Type.Array(MemberBusinessRoleSchema)),
        member_ids: Type.Optional(Type.String({ maxLength: 500 })),
        start_index: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        bookmark: Type.Optional(Type.String()),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 250,
              () => 'must be <= 250',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/businesses/:business_id/members',
    tbValidator(
      'param',
      Type.Object({ business_id: Type.String({ pattern: '^\\d+$', minLength: 1, maxLength: 20 }) }),
    ),
    tbValidator('json', DeleteBusinessMembershipBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/businesses/:business_id/members',
    tbValidator(
      'param',
      Type.Object({ business_id: Type.String({ pattern: '^\\d+$', minLength: 1, maxLength: 20 }) }),
    ),
    tbValidator('json', UpdateBusinessMembershipsBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/businesses/:business_id/members/assets/access',
    tbValidator(
      'param',
      Type.Object({ business_id: Type.String({ pattern: '^\\d+$', minLength: 1, maxLength: 20 }) }),
    ),
    tbValidator('json', BusinessMembersAssetAccessDeleteBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/businesses/:business_id/members/assets/access',
    tbValidator(
      'param',
      Type.Object({ business_id: Type.String({ pattern: '^\\d+$', minLength: 1, maxLength: 20 }) }),
    ),
    tbValidator('json', UpdateMemberAssetAccessBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/businesses/:business_id/members/:member_id/assets',
    tbValidator(
      'param',
      Type.Object({
        business_id: Type.String({ pattern: '^\\d+$', minLength: 1, maxLength: 20 }),
        member_id: Type.String({ pattern: '^\\d+$', minLength: 1, maxLength: 20 }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        asset_type: Type.Optional(
          Type.Union(
            [
              Type.Literal('AD_ACCOUNT'),
              Type.Literal('PROFILE'),
              Type.Literal('ASSET_GROUP'),
              Type.Literal('CATALOG'),
              Type.Literal('CONSUMER'),
              Type.Literal('CONVERSION_TAG'),
            ],
            { default: 'AD_ACCOUNT' },
          ),
        ),
        start_index: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort_by: Type.Optional(AssetSortBySchema),
        sort_ascending: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'true',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        search_by: Type.Optional(AssetSearchBySchema),
        search_value: Type.Optional(Type.String()),
        asset_permission_type: Type.Optional(AssetPermissionTypeSchema),
        ad_account_statuses: Type.Optional(Type.Array(NonDraftEntityStatusSchema)),
        bookmark: Type.Optional(Type.String()),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 250,
              () => 'must be <= 250',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/businesses/:business_id/partners',
    tbValidator(
      'param',
      Type.Object({ business_id: Type.String({ pattern: '^\\d+$', minLength: 1, maxLength: 20 }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        assets_summary: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        partner_type: Type.Optional(PartnerTypeSchema),
        partner_ids: Type.Optional(Type.String({ maxLength: 500 })),
        start_index: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort_ascending: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        business_partner_type: Type.Optional(BusinessPartnerTypeSchema),
        bookmark: Type.Optional(Type.String()),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 250,
              () => 'must be <= 250',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/businesses/:business_id/partners',
    tbValidator(
      'param',
      Type.Object({ business_id: Type.String({ pattern: '^\\d+$', minLength: 1, maxLength: 20 }) }),
    ),
    tbValidator('json', DeleteBusinessPartnersDeleteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/businesses/:business_id/partners/assets',
    tbValidator(
      'param',
      Type.Object({ business_id: Type.String({ pattern: '^\\d+$', minLength: 1, maxLength: 20 }) }),
    ),
    tbValidator('json', DeletePartnerAssetAccessBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/businesses/:business_id/partners/assets',
    tbValidator(
      'param',
      Type.Object({ business_id: Type.String({ pattern: '^\\d+$', minLength: 1, maxLength: 20 }) }),
    ),
    tbValidator('json', UpdatePartnerAssetAccessBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/businesses/:business_id/partners/:partner_id/ad_account_request',
    tbValidator(
      'param',
      Type.Object({
        business_id: Type.String({ pattern: '^\\d+$', minLength: 1, maxLength: 20 }),
        partner_id: Type.String({ pattern: '^\\d+$', minLength: 1, maxLength: 20 }),
      }),
    ),
    tbValidator('json', AgencyOwnedPartnerAdAccountRequestCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/businesses/:business_id/partners/:partner_id/ad_account_requests/:agency_owned_ad_account_request_id',
    tbValidator(
      'param',
      Type.Object({
        business_id: Type.String({ pattern: '^\\d+$', minLength: 1, maxLength: 20 }),
        partner_id: Type.String({ pattern: '^\\d+$', minLength: 1, maxLength: 20 }),
        agency_owned_ad_account_request_id: PinterestLibIntegerFormatTypeSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/businesses/:business_id/partners/:partner_id/ad_account_requests/:agency_owned_ad_account_request_id',
    tbValidator(
      'param',
      Type.Object({
        business_id: Type.String({ pattern: '^\\d+$', minLength: 1, maxLength: 20 }),
        partner_id: Type.String({ pattern: '^\\d+$', minLength: 1, maxLength: 20 }),
        agency_owned_ad_account_request_id: PinterestLibIntegerFormatTypeSchema,
      }),
    ),
    tbValidator('json', AgencyOwnedAdAccountRequestChangesUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/businesses/:business_id/partners/:partner_id/assets',
    tbValidator(
      'param',
      Type.Object({
        business_id: Type.String({ pattern: '^\\d+$', minLength: 1, maxLength: 20 }),
        partner_id: Type.String({ pattern: '^\\d+$', minLength: 1, maxLength: 20 }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        partner_type: Type.Optional(
          Type.Union([Type.Literal('INTERNAL'), Type.Literal('EXTERNAL')], { default: 'INTERNAL' }),
        ),
        asset_type: Type.Optional(
          Type.Union(
            [
              Type.Literal('AD_ACCOUNT'),
              Type.Literal('PROFILE'),
              Type.Literal('ASSET_GROUP'),
              Type.Literal('PINNER_LIST'),
              Type.Literal('CONVERSION_TAG'),
              Type.Literal('CATALOG'),
              Type.Literal('CONSUMER'),
              Type.Literal('CONVERSION_SEGMENT'),
            ],
            { default: 'AD_ACCOUNT' },
          ),
        ),
        start_index: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort_by: Type.Optional(AssetSortBySchema),
        sort_ascending: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'true',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        search_by: Type.Optional(AssetSearchBySchema),
        search_value: Type.Optional(Type.String()),
        bookmark: Type.Optional(Type.String()),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 250,
              () => 'must be <= 250',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/businesses/:business_id/requests/assets/access',
    tbValidator(
      'param',
      Type.Object({ business_id: Type.String({ pattern: '^\\d+$', minLength: 1, maxLength: 20 }) }),
    ),
    tbValidator('json', CreateAssetAccessRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/businesses/:business_id/rmn/contracts/:contract_id',
    tbValidator(
      'param',
      Type.Object({
        contract_id: PinterestLibIntegerFormatTypeSchema,
        business_id: Type.String({ pattern: '^\\d+$', minLength: 1, maxLength: 20 }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        client_business_id: Type.Optional(Type.String({ pattern: '^\\d+$', minLength: 1 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/businesses/:business_id/rmn/contracts/:contract_id/process',
    tbValidator(
      'param',
      Type.Object({
        business_id: Type.String({ pattern: '^\\d+$', minLength: 1, maxLength: 20 }),
        contract_id: Type.String({ pattern: '^\\d+$' }),
      }),
    ),
    tbValidator('json', RmnBillingContractAcceptanceUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/businesses/:business_id/rmn/partners/:partner_id/allowed_domains',
    tbValidator(
      'param',
      Type.Object({
        business_id: Type.String({ pattern: '^\\d+$', minLength: 1, maxLength: 20 }),
        partner_id: Type.String({ pattern: '^\\d+$', minLength: 1, maxLength: 20 }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        partner_type: PartnerTypeSchema,
        acting_business_id: Type.Optional(Type.String({ pattern: '^\\d+$' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/businesses/:business_id/rmn/partners/:partner_id/contracts/history',
    tbValidator(
      'param',
      Type.Object({
        business_id: Type.String({ pattern: '^\\d+$', minLength: 1, maxLength: 20 }),
        partner_id: Type.String({ pattern: '^\\d+$', minLength: 1, maxLength: 20 }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        partner_type: Type.Optional(PartnerTypeSchema),
        client_business_id: Type.Optional(Type.String({ pattern: '^\\d+$', minLength: 1 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/businesses/:business_id/rmn/partners/:partner_id/invite',
    tbValidator(
      'param',
      Type.Object({
        business_id: Type.String({ pattern: '^\\d+$', minLength: 1 }),
        partner_id: Type.String({ pattern: '^\\d+$', minLength: 1 }),
      }),
    ),
    tbValidator('json', RmnPartnershipInviteCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/businesses/:business_id/system_users/:system_user_id',
    tbValidator(
      'param',
      Type.Object({
        business_id: Type.String({ pattern: '^\\d+$', minLength: 1, maxLength: 20 }),
        system_user_id: Type.String({ pattern: '^\\d+$', minLength: 1, maxLength: 20 }),
      }),
    ),
    tbValidator('json', SystemUserUpdateWithRequiredBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
