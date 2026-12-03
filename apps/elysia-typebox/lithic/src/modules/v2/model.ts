import { t, type UnwrapSchema } from 'elysia'
import {
  AuthRuleSchema,
  AuthRuleParametersSchema,
  AuthRuleResultSchema,
  AuthRuleVersionSchema,
  BacktestListItemSchema,
  BacktestTokenSchema,
} from '../../components/schemas'

export const V2Model = {
  getAuthRulesQuery: t.Object({
    ending_before: t.Optional(t.String({ format: 'uuid' })),
    page_size: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 50 })),
    starting_after: t.Optional(t.String({ format: 'uuid' })),
    card_token: t.Optional(t.String({ format: 'uuid' })),
    account_token: t.Optional(t.String({ format: 'uuid' })),
    business_account_token: t.Optional(t.String({ format: 'uuid' })),
    scope: t.Optional(
      t.UnionEnum(['PROGRAM', 'ACCOUNT', 'BUSINESS_ACCOUNT', 'CARD', 'ANY'], {
        default: undefined,
      }),
    ),
    event_stream: t.Optional(
      t.UnionEnum(
        [
          'AUTHORIZATION',
          'THREE_DS_AUTHENTICATION',
          'TOKENIZATION',
          'ACH_CREDIT_RECEIPT',
          'ACH_DEBIT_RECEIPT',
          'CARD_TRANSACTION_UPDATE',
          'ACH_PAYMENT_UPDATE',
        ],
        {
          title: 'Event Stream Types',
          description: 'The event stream during which the rule will be evaluated.',
          default: undefined,
        },
      ),
    ),
    event_streams: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'AUTHORIZATION',
            'THREE_DS_AUTHENTICATION',
            'TOKENIZATION',
            'ACH_CREDIT_RECEIPT',
            'ACH_DEBIT_RECEIPT',
            'CARD_TRANSACTION_UPDATE',
            'ACH_PAYMENT_UPDATE',
          ],
          {
            title: 'Event Stream Types',
            description: 'The event stream during which the rule will be evaluated.',
            default: undefined,
          },
        ),
      ),
    ),
  }),
  getAuthRulesResponse200: t.Object({
    data: t.Array(AuthRuleSchema),
    has_more: t.Boolean({
      description:
        'Indicates whether there are more Auth Rules to be retrieved by paging through the results.',
    }),
  }),
  getAuthRuleByTokenParams: t.Object({ auth_rule_token: t.String({ format: 'uuid' }) }),
  deleteAuthRuleByTokenParams: t.Object({ auth_rule_token: t.String({ format: 'uuid' }) }),
  patchAuthRuleByTokenParams: t.Object({ auth_rule_token: t.String({ format: 'uuid' }) }),
  patchAuthRuleEntitiesParams: t.Object({ auth_rule_token: t.String({ format: 'uuid' }) }),
  postAuthRuleDraftParams: t.Object({ auth_rule_token: t.String({ format: 'uuid' }) }),
  postAuthRuleDraftBody: t.Object({
    parameters: t.Optional(t.Union([t.Null(), AuthRuleParametersSchema])),
  }),
  getAuthRuleFeaturesParams: t.Object({ auth_rule_token: t.String({ format: 'uuid' }) }),
  getAuthRuleFeaturesQuery: t.Object({
    account_token: t.Optional(t.String({ format: 'uuid' })),
    card_token: t.Optional(t.String({ format: 'uuid' })),
  }),
  postAuthRulePromoteParams: t.Object({ auth_rule_token: t.String({ format: 'uuid' }) }),
  getAuthRuleVersionsParams: t.Object({ auth_rule_token: t.String({ format: 'uuid' }) }),
  getAuthRuleVersionsResponse200: t.Object({ data: t.Array(AuthRuleVersionSchema) }),
  getAuthRuleReportParams: t.Object({ auth_rule_token: t.String({ format: 'uuid' }) }),
  getAuthRuleReportQuery: t.Object({ begin: t.Date(), end: t.Date() }),
  getAuthRuleBacktestsParams: t.Object({ auth_rule_token: t.String({ format: 'uuid' }) }),
  getAuthRuleBacktestsQuery: t.Object({
    ending_before: t.Optional(t.String({ format: 'uuid' })),
    page_size: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 50 })),
    starting_after: t.Optional(t.String({ format: 'uuid' })),
  }),
  getAuthRuleBacktestsResponse200: t.Object({
    data: t.Array(BacktestListItemSchema),
    has_more: t.Boolean({
      description:
        'Indicates whether there are more backtests to be retrieved by paging through the results.',
    }),
  }),
  postAuthRuleBacktestParams: t.Object({ auth_rule_token: t.String({ format: 'uuid' }) }),
  postAuthRuleBacktestResponse200: t.Object({ backtest_token: t.Optional(BacktestTokenSchema) }),
  getAuthRuleBacktestByTokenParams: t.Object({
    auth_rule_token: t.String({ format: 'uuid' }),
    auth_rule_backtest_token: t.String({ format: 'uuid' }),
  }),
  getAuthRuleResultsQuery: t.Object({
    ending_before: t.Optional(t.String({ format: 'uuid' })),
    page_size: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 50 })),
    starting_after: t.Optional(t.String({ format: 'uuid' })),
    event_token: t.Optional(t.String({ format: 'uuid' })),
    auth_rule_token: t.Optional(t.String({ format: 'uuid' })),
    begin: t.Optional(t.Date()),
    end: t.Optional(t.Date()),
    has_actions: t.Optional(t.Boolean()),
  }),
  getAuthRuleResultsResponse200: t.Object({
    data: t.Array(AuthRuleResultSchema),
    has_more: t.Boolean({
      description:
        'Indicates whether there are more results to be retrieved by paging through the results.',
    }),
  }),
  getDisputesV2Query: t.Object({
    begin: t.Optional(t.Date()),
    end: t.Optional(t.Date()),
    page_size: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 50 })),
    starting_after: t.Optional(t.String()),
    ending_before: t.Optional(t.String()),
    disputed_transaction_token: t.Optional(t.String({ format: 'uuid' })),
    claim_token: t.Optional(t.String({ format: 'uuid' })),
    card_token: t.Optional(t.String({ format: 'uuid' })),
    account_token: t.Optional(t.String({ format: 'uuid' })),
  }),
  getDisputeByTokenV2Params: t.Object({ dispute_token: t.String({ format: 'uuid' }) }),
} as const

export type V2Model = { [k in keyof typeof V2Model]: UnwrapSchema<(typeof V2Model)[k]> }
