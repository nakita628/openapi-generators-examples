import { t } from 'elysia'

export const TraitAuthorizationHeaderAuthorizationParamsSchema = t.String({
  default: 'Bearer <<YOUR_API_KEY_HERE>>',
})

export const TraitAutomationQueryParamsGroupByParamsSchema = t.Array(t.Literal('step_id'))

export const TraitAutomationQueryParamsStepIdsParamsSchema = t.Array(t.String({ format: 'uuid' }), {
  uniqueItems: true,
})

export const TraitBaseParamsAggregatedByParamsSchema = t.UnionEnum(['day', 'total'], {
  default: 'total',
})

export const TraitBaseParamsEndDateParamsSchema = t.Date({ default: '' })

export const TraitBaseParamsStartDateParamsSchema = t.Date({ default: '' })

export const TraitBaseParamsTimezoneParamsSchema = t.String({ default: 'UTC' })

export const TraitDesignsQueryStringsPageSizeParamsSchema = t.Integer({
  minimum: 0,
  maximum: 9007199254740991,
  default: 100,
})

export const TraitDesignsQueryStringsPageTokenParamsSchema = t.String()

export const TraitDesignsQueryStringsSummaryParamsSchema = t.Boolean({ default: true })

export const TraitOnBehalfOfSubuserOnBehalfOfParamsSchema = t.String({
  default:
    "The subuser's username. This header generates the API call as if the subuser account was making the call.",
})

export const TraitPaginationPageSizeParamsSchema = t.Integer({
  minimum: 1,
  maximum: 100,
  default: 50,
})

export const TraitPaginationPageTokenParamsSchema = t.String()

export const TraitSinglesendQueryParams2AbPhaseIdParamsSchema = t.UnionEnum(['test', 'send'], {
  default: undefined,
})

export const TraitSinglesendQueryParams2AbVariationIdParamsSchema = t.String({ format: 'uuid' })

export const TraitSinglesendQueryParams2GroupByParamsSchema = t.Array(
  t.UnionEnum(['ab_variation', 'ab_phase'], { default: undefined }),
)

export const TraitSinglesendQueryParamsGroupByParamsSchema = t.Array(
  t.UnionEnum(['ab_variation', 'ab_phase'], { default: undefined }),
)

export const TraitStatsAdvancedQueryStringsLimitOffsetAggregatedByParamsSchema = t.UnionEnum(
  ['day', 'week', 'month'],
  { default: undefined },
)

export const TraitStatsAdvancedQueryStringsLimitOffsetEndDateParamsSchema = t.String()

export const TraitStatsAdvancedQueryStringsLimitOffsetLimitParamsSchema = t.Integer({
  maximum: 9007199254740991,
})

export const TraitStatsAdvancedQueryStringsLimitOffsetOffsetParamsSchema = t.Integer({
  maximum: 9007199254740991,
})

export const TraitStatsAdvancedQueryStringsLimitOffsetStartDateParamsSchema = t.String()

export const TraitStatsAdvancedStatsBaseQueryStringsAggregatedByParamsSchema = t.UnionEnum(
  ['day', 'week', 'month'],
  { default: undefined },
)

export const TraitStatsAdvancedStatsBaseQueryStringsEndDateParamsSchema = t.String()

export const TraitStatsAdvancedStatsBaseQueryStringsStartDateParamsSchema = t.String()
