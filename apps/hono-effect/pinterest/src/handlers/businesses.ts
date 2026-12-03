import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assets_summary: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
          bookmark: Schema.optionalKey(Schema.String),
          page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(250),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/businesses/invites',
    sValidator('json', Schema.toStandardSchemaV1(AuthRespondInvitesBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/businesses/:business_id/ad_account_requests',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          business_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 20, {
              expected: 'a string of at most 20 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          partner_id: Schema.optionalKey(PinterestLibIntegerFormatTypeSchema),
          request_ids: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(PinterestLibIntegerFormatTypeSchema)),
            ),
          ),
          statuses: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(AgencyOwnedAdAccountRequestStatusSchema)),
            ),
          ),
          request_direction: AgencyOwnedAdAccountRequestDirectionSchema.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('ALL')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/businesses/:business_id/ad_account_requests/accept',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          business_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 20, {
              expected: 'a string of at most 20 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(AgencyOwnedAdAccountRequestAcceptanceCreateSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/businesses/:business_id/ad_account_requests/reject',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          business_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 20, {
              expected: 'a string of at most 20 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AgencyOwnedAdAccountRequestRejectionCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/businesses/:business_id/analytics',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ business_id: PinterestLibIntegerFormatTypeSchema }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rmn_account_scope: AssetSourceSchema,
          metric_scope: Schema.Literals(['RMN_DEDICATED', 'ALL_BUSINESS']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('RMN_DEDICATED')),
          ),
          start_date: PinterestLibISO8601DateFormatSchema,
          end_date: PinterestLibISO8601DateFormatSchema,
          objective_types: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(MetricsObjectiveTypeSchema).check(Schema.isMinLength(1)),
              ),
            ),
          ),
          click_window_days: Schema.Literals([
            'DAYS_0',
            'DAYS_1',
            'DAYS_7',
            'DAYS_30',
            'DAYS_60',
          ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('DAYS_30'))),
          engagement_window_days: Schema.Literals([
            'DAYS_0',
            'DAYS_1',
            'DAYS_7',
            'DAYS_30',
            'DAYS_60',
          ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('DAYS_30'))),
          view_window_days: Schema.Literals([
            'DAYS_0',
            'DAYS_1',
            'DAYS_7',
            'DAYS_30',
            'DAYS_60',
          ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('DAYS_1'))),
          conversion_report_time: Schema.Literals(['TIME_OF_AD_ACTION', 'TIME_OF_CONVERSION']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('TIME_OF_AD_ACTION')),
          ),
          campaign_summary_statuses: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(MetricsCampaignSummaryStatusSchema).check(Schema.isMinLength(1)),
              ),
            ),
          ),
          metrics: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(ReportingColumnSchema).check(Schema.isMinLength(1))),
          ),
          break_down_type: Schema.Literals([
            'PARTNER',
            'PINNER_LIST',
            'AD_ACCOUNT',
            'CAMPAIGN',
            'PIN',
            'AD_FORMAT',
          ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('AD_ACCOUNT'))),
          search_value: Schema.optionalKey(Schema.String),
          countries_filter: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(CountrySchema)),
            ),
          ),
          advertisers_exclude_filter: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(PinterestLibIntegerFormatTypeSchema)),
            ),
          ),
          advertiser_active_filter: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          partner_ids: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/businesses/:business_id/analytics/aggregated_timeline',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ business_id: PinterestLibIntegerFormatTypeSchema }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rmn_account_scope: AssetSourceSchema,
          metric_scope: Schema.Literals(['RMN_DEDICATED', 'ALL_BUSINESS']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('RMN_DEDICATED')),
          ),
          start_date: PinterestLibISO8601DateFormatSchema,
          end_date: PinterestLibISO8601DateFormatSchema,
          objective_types: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(MetricsObjectiveTypeSchema).check(Schema.isMinLength(1)),
              ),
            ),
          ),
          click_window_days: Schema.Literals([
            'DAYS_0',
            'DAYS_1',
            'DAYS_7',
            'DAYS_30',
            'DAYS_60',
          ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('DAYS_30'))),
          engagement_window_days: Schema.Literals([
            'DAYS_0',
            'DAYS_1',
            'DAYS_7',
            'DAYS_30',
            'DAYS_60',
          ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('DAYS_30'))),
          view_window_days: Schema.Literals([
            'DAYS_0',
            'DAYS_1',
            'DAYS_7',
            'DAYS_30',
            'DAYS_60',
          ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('DAYS_1'))),
          conversion_report_time: Schema.Literals(['TIME_OF_AD_ACTION', 'TIME_OF_CONVERSION']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('TIME_OF_AD_ACTION')),
          ),
          campaign_summary_statuses: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(MetricsCampaignSummaryStatusSchema).check(Schema.isMinLength(1)),
              ),
            ),
          ),
          break_down_type: Schema.Literals(['PARTNER', 'AD_ACCOUNT']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('PARTNER')),
          ),
          metrics: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(ReportingColumnSchema).check(
                Schema.isMinLength(1),
                Schema.isMaxLength(2),
              ),
            ),
          ),
          granularity: GranularitySchema,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/businesses/:business_id/asset_groups',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          business_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 20, {
              expected: 'a string of at most 20 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AssetGroupInputCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/businesses/:business_id/asset_groups',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          business_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 20, {
              expected: 'a string of at most 20 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AssetGroupDeletionDeleteSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/businesses/:business_id/asset_groups',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          business_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 20, {
              expected: 'a string of at most 20 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AssetGroupModificationReadOrUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/businesses/:business_id/assets',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          business_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 20, {
              expected: 'a string of at most 20 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          permissions: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(PermissionsWithOwnerSchema)),
            ),
          ),
          child_asset_id: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^\d+$/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 20, {
                expected: 'a string of at most 20 characters',
              }),
            ),
          ),
          asset_group_id: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^\d+$/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 20, {
                expected: 'a string of at most 20 characters',
              }),
            ),
          ),
          asset_type: Schema.Literals([
            'AD_ACCOUNT',
            'PROFILE',
            'ASSET_GROUP',
            'PINNER_LIST',
            'CONVERSION_TAG',
            'CATALOG',
            'CONSUMER',
            'CONVERSION_SEGMENT',
          ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('AD_ACCOUNT'))),
          start_index: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          sort_by: Schema.optionalKey(AssetSortBySchema),
          sort_ascending: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
          search_by: Schema.optionalKey(AssetSearchBySchema),
          search_value: Schema.optionalKey(Schema.String),
          bookmark: Schema.optionalKey(Schema.String),
          page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(250),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/businesses/:business_id/assets/:asset_id/members',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          business_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 20, {
              expected: 'a string of at most 20 characters',
            }),
          ),
          asset_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 20, {
              expected: 'a string of at most 20 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start_index: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          fetch_system_users: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          bookmark: Schema.optionalKey(Schema.String),
          page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(250),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/businesses/:business_id/assets/:asset_id/partners',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          business_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 20, {
              expected: 'a string of at most 20 characters',
            }),
          ),
          asset_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 20, {
              expected: 'a string of at most 20 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start_index: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          bookmark: Schema.optionalKey(Schema.String),
          page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(250),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/businesses/:business_id/audiences',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          business_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 20, {
              expected: 'a string of at most 20 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          order: Schema.optionalKey(OrderSchema),
          bookmark: Schema.optionalKey(Schema.String),
          page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(250),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/businesses/:business_id/audiences/ad_accounts/shared',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          business_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 20, {
              expected: 'a string of at most 20 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(BusinessToAdAccountSharedAudienceUpdateWithRequiredBodySchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/businesses/:business_id/audiences/businesses/shared',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          business_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 20, {
              expected: 'a string of at most 20 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(BusinessToBusinessSharedAudienceUpdateWithRequiredBodySchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/businesses/:business_id/audiences/shared/accounts',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          business_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 20, {
              expected: 'a string of at most 20 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          audience_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
          account_type: AudienceAccountTypeSchema.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('AD_ACCOUNT')),
          ),
          bookmark: Schema.optionalKey(Schema.String),
          page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(250),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/businesses/:business_id/invites',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          business_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assets_summary: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          is_member: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
          invite_status: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(InviteFilterStatusSchema).check(Schema.isMinLength(1))),
            ),
          ),
          invite_type: Schema.optionalKey(InviteTypeSchema),
          bookmark: Schema.optionalKey(Schema.String),
          page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(250),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/businesses/:business_id/invites',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          business_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CreateMembershipOrPartnershipInvitesBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/businesses/:business_id/invites',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          business_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CancelInvitesRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/businesses/:business_id/invites/assets/access',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          business_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 20, {
              expected: 'a string of at most 20 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CreateAssetInvitesRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/businesses/:business_id/members',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          business_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 20, {
              expected: 'a string of at most 20 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fetch_system_users: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          assets_summary: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          business_roles: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(MemberBusinessRoleSchema)),
            ),
          ),
          member_ids: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 500, {
                expected: 'a string of at most 500 characters',
              }),
            ),
          ),
          start_index: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          bookmark: Schema.optionalKey(Schema.String),
          page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(250),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/businesses/:business_id/members',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          business_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 20, {
              expected: 'a string of at most 20 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(DeleteBusinessMembershipBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/businesses/:business_id/members',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          business_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 20, {
              expected: 'a string of at most 20 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UpdateBusinessMembershipsBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/businesses/:business_id/members/assets/access',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          business_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 20, {
              expected: 'a string of at most 20 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(BusinessMembersAssetAccessDeleteBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/businesses/:business_id/members/assets/access',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          business_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 20, {
              expected: 'a string of at most 20 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UpdateMemberAssetAccessBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/businesses/:business_id/members/:member_id/assets',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          business_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 20, {
              expected: 'a string of at most 20 characters',
            }),
          ),
          member_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 20, {
              expected: 'a string of at most 20 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          asset_type: Schema.Literals([
            'AD_ACCOUNT',
            'PROFILE',
            'ASSET_GROUP',
            'CATALOG',
            'CONSUMER',
            'CONVERSION_TAG',
          ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('AD_ACCOUNT'))),
          start_index: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          sort_by: Schema.optionalKey(AssetSortBySchema),
          sort_ascending: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
          search_by: Schema.optionalKey(AssetSearchBySchema),
          search_value: Schema.optionalKey(Schema.String),
          asset_permission_type: Schema.optionalKey(AssetPermissionTypeSchema),
          ad_account_statuses: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(NonDraftEntityStatusSchema)),
            ),
          ),
          bookmark: Schema.optionalKey(Schema.String),
          page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(250),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/businesses/:business_id/partners',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          business_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 20, {
              expected: 'a string of at most 20 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assets_summary: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          partner_type: Schema.optionalKey(PartnerTypeSchema),
          partner_ids: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 500, {
                expected: 'a string of at most 500 characters',
              }),
            ),
          ),
          start_index: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          sort_ascending: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          business_partner_type: Schema.optionalKey(BusinessPartnerTypeSchema),
          bookmark: Schema.optionalKey(Schema.String),
          page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(250),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/businesses/:business_id/partners',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          business_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 20, {
              expected: 'a string of at most 20 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(DeleteBusinessPartnersDeleteSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/businesses/:business_id/partners/assets',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          business_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 20, {
              expected: 'a string of at most 20 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(DeletePartnerAssetAccessBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/businesses/:business_id/partners/assets',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          business_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 20, {
              expected: 'a string of at most 20 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UpdatePartnerAssetAccessBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/businesses/:business_id/partners/:partner_id/ad_account_request',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          business_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 20, {
              expected: 'a string of at most 20 characters',
            }),
          ),
          partner_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 20, {
              expected: 'a string of at most 20 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AgencyOwnedPartnerAdAccountRequestCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/businesses/:business_id/partners/:partner_id/ad_account_requests/:agency_owned_ad_account_request_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          business_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 20, {
              expected: 'a string of at most 20 characters',
            }),
          ),
          partner_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 20, {
              expected: 'a string of at most 20 characters',
            }),
          ),
          agency_owned_ad_account_request_id: PinterestLibIntegerFormatTypeSchema,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/businesses/:business_id/partners/:partner_id/ad_account_requests/:agency_owned_ad_account_request_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          business_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 20, {
              expected: 'a string of at most 20 characters',
            }),
          ),
          partner_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 20, {
              expected: 'a string of at most 20 characters',
            }),
          ),
          agency_owned_ad_account_request_id: PinterestLibIntegerFormatTypeSchema,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AgencyOwnedAdAccountRequestChangesUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/businesses/:business_id/partners/:partner_id/assets',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          business_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 20, {
              expected: 'a string of at most 20 characters',
            }),
          ),
          partner_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 20, {
              expected: 'a string of at most 20 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          partner_type: Schema.Literals(['INTERNAL', 'EXTERNAL']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('INTERNAL')),
          ),
          asset_type: Schema.Literals([
            'AD_ACCOUNT',
            'PROFILE',
            'ASSET_GROUP',
            'PINNER_LIST',
            'CONVERSION_TAG',
            'CATALOG',
            'CONSUMER',
            'CONVERSION_SEGMENT',
          ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('AD_ACCOUNT'))),
          start_index: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          sort_by: Schema.optionalKey(AssetSortBySchema),
          sort_ascending: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
          search_by: Schema.optionalKey(AssetSearchBySchema),
          search_value: Schema.optionalKey(Schema.String),
          bookmark: Schema.optionalKey(Schema.String),
          page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(250),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/businesses/:business_id/requests/assets/access',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          business_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 20, {
              expected: 'a string of at most 20 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CreateAssetAccessRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/businesses/:business_id/rmn/contracts/:contract_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          contract_id: PinterestLibIntegerFormatTypeSchema,
          business_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 20, {
              expected: 'a string of at most 20 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          client_business_id: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^\d+$/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/businesses/:business_id/rmn/contracts/:contract_id/process',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          business_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 20, {
              expected: 'a string of at most 20 characters',
            }),
          ),
          contract_id: Schema.String.check(Schema.isPattern(/^\d+$/)),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(RmnBillingContractAcceptanceUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/businesses/:business_id/rmn/partners/:partner_id/allowed_domains',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          business_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 20, {
              expected: 'a string of at most 20 characters',
            }),
          ),
          partner_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 20, {
              expected: 'a string of at most 20 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          partner_type: PartnerTypeSchema,
          acting_business_id: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^\d+$/))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/businesses/:business_id/rmn/partners/:partner_id/contracts/history',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          business_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 20, {
              expected: 'a string of at most 20 characters',
            }),
          ),
          partner_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 20, {
              expected: 'a string of at most 20 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          partner_type: Schema.optionalKey(PartnerTypeSchema),
          client_business_id: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^\d+$/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/businesses/:business_id/rmn/partners/:partner_id/invite',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          business_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          partner_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(RmnPartnershipInviteCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/businesses/:business_id/system_users/:system_user_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          business_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 20, {
              expected: 'a string of at most 20 characters',
            }),
          ),
          system_user_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 20, {
              expected: 'a string of at most 20 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(SystemUserUpdateWithRequiredBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
