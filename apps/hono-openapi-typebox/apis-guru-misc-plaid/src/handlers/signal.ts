import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  PlaidErrorSchema,
  SignalDecisionReportRequestSchema,
  SignalDecisionReportResponseSchema,
  SignalEvaluateRequestSchema,
  SignalEvaluateResponseSchema,
  SignalPrepareRequestSchema,
  SignalPrepareResponseSchema,
  SignalReturnReportRequestSchema,
  SignalReturnReportResponseSchema,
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
    '/signal/decision/report',
    describeRoute({
      description:
        'After calling `/signal/evaluate`, call `/signal/decision/report` to report whether the transaction was initiated. This endpoint will return an [`INVALID_FIELD`](/docs/errors/invalid-request/#invalid_field) error if called a second time with a different value for `initiated`.',
      externalDocs: { url: '/api/products/signal#signaldecisionreport' },
      operationId: 'signalDecisionReport',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { 'example-1': { value: { request_id: 'mdqfuVxeoza6mhu' } } },
              schema: resolver(toStandardSchemaV1(SignalDecisionReportResponseSchema)),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PlaidErrorSchema)) },
          },
          description: 'Error response.',
        },
      },
      summary: 'Report whether you initiated an ACH transaction',
      tags: ['plaid'],
    }),
    validator('json', toStandardSchemaV1(SignalDecisionReportRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/signal/evaluate',
    describeRoute({
      description:
        'Use `/signal/evaluate` to evaluate a planned ACH transaction to get a return risk assessment (such as a risk score and risk tier) and additional risk signals.\n\nIn order to obtain a valid score for an ACH transaction, Plaid must have an access token for the account, and the Item must be healthy (receiving product updates) or have recently been in a healthy state. If the transaction does not meet eligibility requirements, an error will be returned corresponding to the underlying cause. If `/signal/evaluate` is called on the same transaction multiple times within a 24-hour period, cached results may be returned. For more information please refer to the error documentation on [Item errors](/docs/errors/item/) and [Link in Update Mode](/docs/link/update-mode/).\n\nNote: This request may take some time to complete if Signal is being added to an existing Item. This is because Plaid must communicate directly with the institution when retrieving the data for the first time.',
      externalDocs: { url: '/api/products/signal#signalevaluate' },
      operationId: 'signalEvaluate',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    core_attributes: {
                      days_since_first_plaid_connection: 510,
                      is_savings_or_money_market_account: false,
                      plaid_connections_count_30d: 7,
                      plaid_connections_count_7d: 6,
                      total_plaid_connections_count: 15,
                    },
                    request_id: 'mdqfuVxeoza6mhu',
                    scores: {
                      bank_initiated_return_risk: { risk_tier: 7, score: 72 },
                      customer_initiated_return_risk: { risk_tier: 1, score: 9 },
                    },
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(SignalEvaluateResponseSchema)),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PlaidErrorSchema)) },
          },
          description: 'Error response.',
        },
      },
      summary: 'Evaluate a planned ACH transaction',
      tags: ['plaid'],
    }),
    validator('json', toStandardSchemaV1(SignalEvaluateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/signal/prepare',
    describeRoute({
      description:
        'When Link is not initialized with Signal, call `/signal/prepare` to opt-in that Item to the Signal data collection process, developing a Signal score.\n\nIf you are using other Plaid products after Link, e.g. Identity or Assets, call `/signal/prepare` after those product calls are complete.\n\nExample flow: Link is initialized with Auth, call `/auth/get` for the account and routing number, call `/identity/get` to retrieve bank ownership details, then call `/signal/prepare` to begin Signal data collection. Later, once you have obtained details about the proposed transaction from the user, call `/signal/evaluate` for a Signal score. For more information please see [Recommendations for initializing Link with specific product combinations](https://www.plaid.com/docs/link/initializing-products/#recommendations-for-initializing-link-with-specific-product-combinations).',
      externalDocs: { url: '/api/products/signal#signalprepare' },
      operationId: 'signalPrepare',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { 'example-1': { value: { request_id: 'mdqfuVxeoza6mhu' } } },
              schema: resolver(toStandardSchemaV1(SignalPrepareResponseSchema)),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PlaidErrorSchema)) },
          },
          description: 'Error response.',
        },
      },
      summary: 'Opt-in an Item to Signal',
      tags: ['plaid'],
    }),
    validator('json', toStandardSchemaV1(SignalPrepareRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/signal/return/report',
    describeRoute({
      description:
        'Call the `/signal/return/report` endpoint to report a returned transaction that was previously sent to the `/signal/evaluate` endpoint. Your feedback will be used by the model to incorporate the latest risk trend in your portfolio.',
      externalDocs: { url: '/api/products/signal#signalreturnreport' },
      operationId: 'signalReturnReport',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { 'example-1': { value: { request_id: 'mdqfuVxeoza6mhu' } } },
              schema: resolver(toStandardSchemaV1(SignalReturnReportResponseSchema)),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PlaidErrorSchema)) },
          },
          description: 'Error response.',
        },
      },
      summary: 'Report a return for an ACH transaction',
      tags: ['plaid'],
    }),
    validator('json', toStandardSchemaV1(SignalReturnReportRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
