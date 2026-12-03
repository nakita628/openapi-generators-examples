import { Elysia } from 'elysia'
import {
  APIClientIDSchema,
  APISecretSchema,
  AccessTokenSchema,
  BankInitiatedReturnRiskSchema,
  BankInitiatedRiskTierSchema,
  CustomerInitiatedReturnRiskSchema,
  CustomerInitiatedRiskTierSchema,
  PlaidErrorSchema,
  PlaidErrorTypeSchema,
  RecommendationStringSchema,
  RequestIDSchema,
  RiskProfileSchema,
  RuleDetailsSchema,
  RuleResultSchema,
  RulesetSchema,
  SignalAddressDataSchema,
  SignalDecisionOutcomeSchema,
  SignalDecisionReportRequestSchema,
  SignalDecisionReportResponseSchema,
  SignalDeviceSchema,
  SignalEvaluateCoreAttributesSchema,
  SignalEvaluateRequestSchema,
  SignalEvaluateResponseSchema,
  SignalPaymentMethodSchema,
  SignalPersonNameSchema,
  SignalPrepareRequestSchema,
  SignalPrepareResponseSchema,
  SignalReturnReportRequestSchema,
  SignalReturnReportResponseSchema,
  SignalScheduleDefaultPaymentMethodSchema,
  SignalScheduleRecommendationSchema,
  SignalScheduleRequestSchema,
  SignalScheduleResponseSchema,
  SignalScoreSchema,
  SignalScoresSchema,
  SignalUserSchema,
  SignalWarningSchema,
} from '../../components/schemas'
import { SignalModel } from './model'

export const signal = new Elysia()
  .model({
    APIClientID: APIClientIDSchema,
    APISecret: APISecretSchema,
    AccessToken: AccessTokenSchema,
    BankInitiatedReturnRisk: BankInitiatedReturnRiskSchema,
    BankInitiatedRiskTier: BankInitiatedRiskTierSchema,
    CustomerInitiatedReturnRisk: CustomerInitiatedReturnRiskSchema,
    CustomerInitiatedRiskTier: CustomerInitiatedRiskTierSchema,
    PlaidError: PlaidErrorSchema,
    PlaidErrorType: PlaidErrorTypeSchema,
    RecommendationString: RecommendationStringSchema,
    RequestID: RequestIDSchema,
    RiskProfile: RiskProfileSchema,
    RuleDetails: RuleDetailsSchema,
    RuleResult: RuleResultSchema,
    Ruleset: RulesetSchema,
    SignalAddressData: SignalAddressDataSchema,
    SignalDecisionOutcome: SignalDecisionOutcomeSchema,
    SignalDecisionReportRequest: SignalDecisionReportRequestSchema,
    SignalDecisionReportResponse: SignalDecisionReportResponseSchema,
    SignalDevice: SignalDeviceSchema,
    SignalEvaluateCoreAttributes: SignalEvaluateCoreAttributesSchema,
    SignalEvaluateRequest: SignalEvaluateRequestSchema,
    SignalEvaluateResponse: SignalEvaluateResponseSchema,
    SignalPaymentMethod: SignalPaymentMethodSchema,
    SignalPersonName: SignalPersonNameSchema,
    SignalPrepareRequest: SignalPrepareRequestSchema,
    SignalPrepareResponse: SignalPrepareResponseSchema,
    SignalReturnReportRequest: SignalReturnReportRequestSchema,
    SignalReturnReportResponse: SignalReturnReportResponseSchema,
    SignalScheduleDefaultPaymentMethod: SignalScheduleDefaultPaymentMethodSchema,
    SignalScheduleRecommendation: SignalScheduleRecommendationSchema,
    SignalScheduleRequest: SignalScheduleRequestSchema,
    SignalScheduleResponse: SignalScheduleResponseSchema,
    SignalScore: SignalScoreSchema,
    SignalScores: SignalScoresSchema,
    SignalUser: SignalUserSchema,
    SignalWarning: SignalWarningSchema,
  })
  .post('/signal/evaluate', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SignalEvaluateRequest',
    response: { 200: 'SignalEvaluateResponse', default: 'PlaidError' },
    detail: {
      tags: ['plaid'],
      summary: 'Evaluate a planned ACH transaction',
      description:
        'Use `/signal/evaluate` to evaluate a planned ACH transaction to get a return risk assessment and additional risk signals.\n\nBefore using `/signal/evaluate`, you must first [create a ruleset](https://plaid.com/docs/signal/signal-rules/) in the Dashboard under [**Signal->Rules**](https://dashboard.plaid.com/signal/risk-profiles).\n\n`/signal/evaluate` can be used with either Signal Transaction Scores or the Balance product. Which product is used will be determined by the `ruleset_key` that you provide. For more details, see [Signal Rules](https://plaid.com/docs/signal/signal-rules/).\n\nNote: This request may have higher latency when using a Balance-only ruleset. This is because Plaid must communicate directly with the institution to request data. Balance-only rulesets may have latency of up to 30 seconds or more; if you encounter errors, you may find it necessary to adjust your timeout period when making requests.',
      operationId: 'signalEvaluate',
    },
  })
  .post('/signal/schedule', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SignalScheduleRequest',
    response: { 200: 'SignalScheduleResponse', default: 'PlaidError' },
    detail: {
      tags: ['plaid'],
      summary: 'Schedule a planned ACH transaction',
      description: 'Use `/signal/schedule` to schedule a planned ACH transaction.',
      operationId: 'signalSchedule',
    },
  })
  .post('/signal/decision/report', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SignalDecisionReportRequest',
    response: { 200: 'SignalDecisionReportResponse', default: 'PlaidError' },
    detail: {
      tags: ['plaid'],
      summary: 'Report whether you initiated an ACH transaction',
      description:
        "After you call `/signal/evaluate`, Plaid will normally infer the outcome from your Signal Rules. However, if you are not using Signal Rules, if the Signal Rules outcome was `REVIEW`, or if you take a different action than the one determined by the Signal Rules, you will need to call `/signal/decision/report`. This helps improve Signal Transaction Score accuracy for your account and is necessary for proper functioning of the rule performance and rule tuning capabilities in the Dashboard. If your effective decision changes after calling `/signal/decision/report` (for example, you indicated that you accepted a transaction, but later on, your payment processor rejected it, so it was never initiated), call `/signal/decision/report` again for the transaction to correct Plaid's records.\n\nIf you are using Plaid Transfer as your payment processor, you also do not need to call `/signal/decision/report`, as Plaid can infer outcomes from your Transfer activity.\n\nIf using a Balance-only ruleset, this endpoint will not impact scores (Balance does not use scores), but is necessary to view accurate transaction outcomes and tune rule logic in the Dashboard.",
      operationId: 'signalDecisionReport',
    },
  })
  .post('/signal/return/report', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SignalReturnReportRequest',
    response: { 200: 'SignalReturnReportResponse', default: 'PlaidError' },
    detail: {
      tags: ['plaid'],
      summary: 'Report a return for an ACH transaction',
      description:
        'Call the `/signal/return/report` endpoint to report a returned transaction that was previously sent to the `/signal/evaluate` endpoint. Your feedback will be used by the model to incorporate the latest risk trends into your scores and tune rule logic. If using a Balance-only ruleset, this endpoint will not impact scores (as Balance does not use scores), but is necessary to view accurate transaction outcomes and tune rule logic in the Dashboard.',
      operationId: 'signalReturnReport',
    },
  })
  .post('/signal/prepare', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SignalPrepareRequest',
    response: { 200: 'SignalPrepareResponse', default: 'PlaidError' },
    detail: {
      tags: ['plaid'],
      summary: 'Opt-in an Item to Signal Transaction Scores',
      description:
        'When an Item is not initialized with `signal`, call `/signal/prepare` to opt-in that Item to the data collection process used to develop a Signal Transaction Score. This should be done on Items where `signal` was added in the `additional_consented_products` array but not in the `products`, `optional_products`, or `required_if_supported_products` array. If `/signal/prepare` is skipped on an Item that is not initialized with `signal`, the initial call to `/signal/evaluate` on that Item will be less accurate, because Plaid will have access to less data for computing the Signal Transaction Score.\n\nIf your integration is purely Balance-only, this endpoint will have no effect, as Balance-only rulesets do not calculate a Signal Transaction Score.\n\nIf run on an Item that is already initialized with `signal`, this endpoint will return a 200 response and will not modify the Item.',
      operationId: 'signalPrepare',
    },
  })
