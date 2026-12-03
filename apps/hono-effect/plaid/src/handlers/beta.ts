import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import {
  TransactionsRulesCreateRequestSchema,
  TransactionsRulesListRequestSchema,
  TransactionsRulesRemoveRequestSchema,
  BetaWebhookEventsListRequestSchema,
  CreditBankEmploymentGetRequestSchema,
  TransactionsUserInsightsGetRequestSchema,
  BetaCashAdvanceIncomeInsightsV1GetRequestSchema,
  BetaEwaReportV1GetRequestSchema,
  BetaIssuesV1GetRequestSchema,
  BetaIssuesV1ListRequestSchema,
  BetaIssuesV1MatchRequestSchema,
  BetaIssuesV1SubscribeRequestSchema,
  BetaIssuesV1UnsubscribeRequestSchema,
  BetaPartnerCustomerV1CreateRequestSchema,
  BetaPartnerCustomerV1GetRequestSchema,
  BetaPartnerCustomerV1UpdateRequestSchema,
  BetaPartnerCustomerV1EnableRequestSchema,
} from '../components'

export const betaHandler = new Hono()
  .post(
    '/beta/webhook_events/list',
    sValidator('json', Schema.toStandardSchemaV1(BetaWebhookEventsListRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/beta/credit/v1/bank_employment/get',
    sValidator('json', Schema.toStandardSchemaV1(CreditBankEmploymentGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/beta/transactions/rules/v1/create',
    sValidator('json', Schema.toStandardSchemaV1(TransactionsRulesCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/beta/transactions/rules/v1/list',
    sValidator('json', Schema.toStandardSchemaV1(TransactionsRulesListRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/beta/transactions/rules/v1/remove',
    sValidator('json', Schema.toStandardSchemaV1(TransactionsRulesRemoveRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/beta/transactions/user_insights/v1/get',
    sValidator('json', Schema.toStandardSchemaV1(TransactionsUserInsightsGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/beta/ewa_report/v1/get',
    sValidator('json', Schema.toStandardSchemaV1(BetaEwaReportV1GetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/beta/cash_advance/income_insights/v1/get',
    sValidator('json', Schema.toStandardSchemaV1(BetaCashAdvanceIncomeInsightsV1GetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/beta/issues/v1/get',
    sValidator('json', Schema.toStandardSchemaV1(BetaIssuesV1GetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/beta/issues/v1/list',
    sValidator('json', Schema.toStandardSchemaV1(BetaIssuesV1ListRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/beta/issues/v1/match',
    sValidator('json', Schema.toStandardSchemaV1(BetaIssuesV1MatchRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/beta/issues/v1/subscribe',
    sValidator('json', Schema.toStandardSchemaV1(BetaIssuesV1SubscribeRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/beta/issues/v1/unsubscribe',
    sValidator('json', Schema.toStandardSchemaV1(BetaIssuesV1UnsubscribeRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/beta/partner/customer/v1/create',
    sValidator('json', Schema.toStandardSchemaV1(BetaPartnerCustomerV1CreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/beta/partner/customer/v1/get',
    sValidator('json', Schema.toStandardSchemaV1(BetaPartnerCustomerV1GetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/beta/partner/customer/v1/update',
    sValidator('json', Schema.toStandardSchemaV1(BetaPartnerCustomerV1UpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/beta/partner/customer/v1/enable',
    sValidator('json', Schema.toStandardSchemaV1(BetaPartnerCustomerV1EnableRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
