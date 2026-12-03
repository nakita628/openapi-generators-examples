import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  PlaidErrorSchema,
  SignalEvaluateRequestSchema,
  SignalEvaluateResponseSchema,
  SignalScheduleRequestSchema,
  SignalScheduleResponseSchema,
  SignalDecisionReportRequestSchema,
  SignalDecisionReportResponseSchema,
  SignalReturnReportRequestSchema,
  SignalReturnReportResponseSchema,
  SignalPrepareRequestSchema,
  SignalPrepareResponseSchema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const signalHandler = new Hono()
  .post(
    '/signal/evaluate',
    describeRoute({
      tags: ['plaid'],
      summary: 'Evaluate a planned ACH transaction',
      externalDocs: { url: '/api/products/signal#signalevaluate' },
      operationId: 'signalEvaluate',
      description:
        'Use `/signal/evaluate` to evaluate a planned ACH transaction to get a return risk assessment and additional risk signals.\n\nBefore using `/signal/evaluate`, you must first [create a ruleset](https://plaid.com/docs/signal/signal-rules/) in the Dashboard under [**Signal->Rules**](https://dashboard.plaid.com/signal/risk-profiles).\n\n`/signal/evaluate` can be used with either Signal Transaction Scores or the Balance product. Which product is used will be determined by the `ruleset_key` that you provide. For more details, see [Signal Rules](https://plaid.com/docs/signal/signal-rules/).\n\nNote: This request may have higher latency when using a Balance-only ruleset. This is because Plaid must communicate directly with the institution to request data. Balance-only rulesets may have latency of up to 30 seconds or more; if you encounter errors, you may find it necessary to adjust your timeout period when making requests.',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(SignalEvaluateResponseSchema)),
              examples: {
                'example-1': {
                  value: {
                    scores: {
                      customer_initiated_return_risk: { score: 9 },
                      bank_initiated_return_risk: { score: 82 },
                    },
                    core_attributes: { available_balance: 2200, current_balance: 2000 },
                    ruleset: {
                      ruleset_key: 'onboarding_flow',
                      result: 'REROUTE',
                      triggered_rule_details: {
                        internal_note:
                          'Rerouting customer to different payment method, since bank risk score is too high',
                      },
                    },
                    warnings: [],
                    request_id: 'mdqfuVxeoza6mhu',
                  },
                },
              },
            },
          },
        },
        default: {
          description: 'Error response.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PlaidErrorSchema)) },
          },
        },
      },
    }),
    validator('json', toStandardSchemaV1(SignalEvaluateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/signal/schedule',
    describeRoute({
      tags: ['plaid'],
      summary: 'Schedule a planned ACH transaction',
      externalDocs: { url: 'none' },
      operationId: 'signalSchedule',
      description: 'Use `/signal/schedule` to schedule a planned ACH transaction.',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(SignalScheduleResponseSchema)),
              examples: {
                'example-1': {
                  value: {
                    optimal_date: '2025-01-17',
                    recommendations: [
                      { date: '2025-01-15', recommendation: 'RECOMMENDED', rank: 2 },
                      { date: '2025-01-16', recommendation: 'NOT_RECOMMENDED', rank: null },
                      { date: '2025-01-17', recommendation: 'RECOMMENDED', rank: 1 },
                      { date: '2025-01-20', recommendation: 'NOT_RECOMMENDED', rank: null },
                      { date: '2025-01-21', recommendation: 'UNKNOWN', rank: null },
                    ],
                    warnings: [],
                    request_id: 'mdqfuVxeoza6mhu',
                  },
                },
              },
            },
          },
        },
        default: {
          description: 'Error response.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PlaidErrorSchema)) },
          },
        },
      },
    }),
    validator('json', toStandardSchemaV1(SignalScheduleRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/signal/decision/report',
    describeRoute({
      tags: ['plaid'],
      summary: 'Report whether you initiated an ACH transaction',
      externalDocs: { url: '/api/products/signal#signaldecisionreport' },
      operationId: 'signalDecisionReport',
      description:
        "After you call `/signal/evaluate`, Plaid will normally infer the outcome from your Signal Rules. However, if you are not using Signal Rules, if the Signal Rules outcome was `REVIEW`, or if you take a different action than the one determined by the Signal Rules, you will need to call `/signal/decision/report`. This helps improve Signal Transaction Score accuracy for your account and is necessary for proper functioning of the rule performance and rule tuning capabilities in the Dashboard. If your effective decision changes after calling `/signal/decision/report` (for example, you indicated that you accepted a transaction, but later on, your payment processor rejected it, so it was never initiated), call `/signal/decision/report` again for the transaction to correct Plaid's records.\n\nIf you are using Plaid Transfer as your payment processor, you also do not need to call `/signal/decision/report`, as Plaid can infer outcomes from your Transfer activity.\n\nIf using a Balance-only ruleset, this endpoint will not impact scores (Balance does not use scores), but is necessary to view accurate transaction outcomes and tune rule logic in the Dashboard.",
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(SignalDecisionReportResponseSchema)),
              examples: { 'example-1': { value: { request_id: 'mdqfuVxeoza6mhu' } } },
            },
          },
        },
        default: {
          description: 'Error response.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PlaidErrorSchema)) },
          },
        },
      },
    }),
    validator('json', toStandardSchemaV1(SignalDecisionReportRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/signal/return/report',
    describeRoute({
      tags: ['plaid'],
      summary: 'Report a return for an ACH transaction',
      externalDocs: { url: '/api/products/signal#signalreturnreport' },
      operationId: 'signalReturnReport',
      description:
        'Call the `/signal/return/report` endpoint to report a returned transaction that was previously sent to the `/signal/evaluate` endpoint. Your feedback will be used by the model to incorporate the latest risk trends into your scores and tune rule logic. If using a Balance-only ruleset, this endpoint will not impact scores (as Balance does not use scores), but is necessary to view accurate transaction outcomes and tune rule logic in the Dashboard.',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(SignalReturnReportResponseSchema)),
              examples: { 'example-1': { value: { request_id: 'mdqfuVxeoza6mhu' } } },
            },
          },
        },
        default: {
          description: 'Error response.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PlaidErrorSchema)) },
          },
        },
      },
    }),
    validator('json', toStandardSchemaV1(SignalReturnReportRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/signal/prepare',
    describeRoute({
      tags: ['plaid'],
      summary: 'Opt-in an Item to Signal Transaction Scores',
      externalDocs: { url: '/api/products/signal#signalprepare' },
      operationId: 'signalPrepare',
      description:
        'When an Item is not initialized with `signal`, call `/signal/prepare` to opt-in that Item to the data collection process used to develop a Signal Transaction Score. This should be done on Items where `signal` was added in the `additional_consented_products` array but not in the `products`, `optional_products`, or `required_if_supported_products` array. If `/signal/prepare` is skipped on an Item that is not initialized with `signal`, the initial call to `/signal/evaluate` on that Item will be less accurate, because Plaid will have access to less data for computing the Signal Transaction Score.\n\nIf your integration is purely Balance-only, this endpoint will have no effect, as Balance-only rulesets do not calculate a Signal Transaction Score.\n\nIf run on an Item that is already initialized with `signal`, this endpoint will return a 200 response and will not modify the Item.',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(SignalPrepareResponseSchema)),
              examples: { 'example-1': { value: { request_id: 'mdqfuVxeoza6mhu' } } },
            },
          },
        },
        default: {
          description: 'Error response.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PlaidErrorSchema)) },
          },
        },
      },
    }),
    validator('json', toStandardSchemaV1(SignalPrepareRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
