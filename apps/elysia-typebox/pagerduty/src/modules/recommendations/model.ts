import { t, type UnwrapSchema } from 'elysia'
import { RecommendedRuleSchema } from '../../components/schemas'

export const RecommendationsModel = {
  listRecommendedRulesQuery: t.Object({
    service_id: t.Optional(t.String()),
    'service_ids[]': t.Optional(t.Array(t.String(), { uniqueItems: true })),
    'team_ids[]': t.Optional(t.Array(t.String(), { uniqueItems: true })),
    'actions[]': t.Optional(
      t.Array(t.UnionEnum(['suppress', 'severity', 'priority'], { default: undefined }), {
        uniqueItems: true,
      }),
    ),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 50, default: 25 })),
    cursor: t.Optional(t.String()),
  }),
  listRecommendedRulesHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  listRecommendedRulesResponse200: t.Object({
    recommended_rules: t.Optional(t.Array(RecommendedRuleSchema)),
    next_cursor: t.Optional(
      t.Union([
        t.String({
          description:
            'Cursor to retrieve the next page of results. Null if there are no more results.',
        }),
        t.Null(),
      ]),
    ),
  }),
  listRecommendedRulesResponse400: t.Unknown(),
  listRecommendedRulesResponse401: t.Unknown(),
  listRecommendedRulesResponse403: t.Unknown(),
  listRecommendedRulesResponse429: t.Unknown(),
  listRecommendedRulesResponse500: t.Unknown(),
  dismissRecommendedRuleParams: t.Object({ service_id: t.String(), recommendation_id: t.String() }),
  dismissRecommendedRuleHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  dismissRecommendedRuleResponse200: t.Object({ status: t.Optional(t.Literal('ok')) }),
  dismissRecommendedRuleResponse400: t.Unknown(),
  dismissRecommendedRuleResponse401: t.Unknown(),
  dismissRecommendedRuleResponse403: t.Unknown(),
  dismissRecommendedRuleResponse404: t.Unknown(),
  dismissRecommendedRuleResponse429: t.Unknown(),
  dismissRecommendedRuleResponse500: t.Unknown(),
  acceptRecommendedRuleParams: t.Object({ service_id: t.String(), recommendation_id: t.String() }),
  acceptRecommendedRuleHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  acceptRecommendedRuleResponse200: t.Object({ status: t.Optional(t.Literal('ok')) }),
  acceptRecommendedRuleResponse400: t.Unknown(),
  acceptRecommendedRuleResponse401: t.Unknown(),
  acceptRecommendedRuleResponse403: t.Unknown(),
  acceptRecommendedRuleResponse404: t.Unknown(),
  acceptRecommendedRuleResponse429: t.Unknown(),
  acceptRecommendedRuleResponse500: t.Unknown(),
  deleteAcceptedRecommendedRuleParams: t.Object({ service_id: t.String(), rule_id: t.String() }),
  deleteAcceptedRecommendedRuleHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  deleteAcceptedRecommendedRuleResponse200: t.Object({ status: t.Optional(t.Literal('ok')) }),
  deleteAcceptedRecommendedRuleResponse400: t.Unknown(),
  deleteAcceptedRecommendedRuleResponse401: t.Unknown(),
  deleteAcceptedRecommendedRuleResponse403: t.Unknown(),
  deleteAcceptedRecommendedRuleResponse404: t.Unknown(),
  deleteAcceptedRecommendedRuleResponse429: t.Unknown(),
  deleteAcceptedRecommendedRuleResponse500: t.Unknown(),
} as const

export type RecommendationsModel = {
  [k in keyof typeof RecommendationsModel]: UnwrapSchema<(typeof RecommendationsModel)[k]>
}
