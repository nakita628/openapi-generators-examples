import { Hono } from 'hono'
import {
  postBetaWebhookEventsListHandler,
  postBetaCreditV1BankEmploymentGetHandler,
  postBetaTransactionsRulesV1CreateHandler,
  postBetaTransactionsRulesV1ListHandler,
  postBetaTransactionsRulesV1RemoveHandler,
  postBetaTransactionsUserInsightsV1GetHandler,
  postBetaEwaReportV1GetHandler,
  postBetaCashAdvanceIncomeInsightsV1GetHandler,
  postBetaIssuesV1GetHandler,
  postBetaIssuesV1ListHandler,
  postBetaIssuesV1MatchHandler,
  postBetaIssuesV1SubscribeHandler,
  postBetaIssuesV1UnsubscribeHandler,
  postBetaPartnerCustomerV1CreateHandler,
  postBetaPartnerCustomerV1GetHandler,
  postBetaPartnerCustomerV1UpdateHandler,
  postBetaPartnerCustomerV1EnableHandler,
} from '../routes'

export const betaHandler = new Hono()
  .post(
    '/beta/webhook_events/list',
    postBetaWebhookEventsListHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/beta/credit/v1/bank_employment/get',
    postBetaCreditV1BankEmploymentGetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/beta/transactions/rules/v1/create',
    postBetaTransactionsRulesV1CreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/beta/transactions/rules/v1/list',
    postBetaTransactionsRulesV1ListHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/beta/transactions/rules/v1/remove',
    postBetaTransactionsRulesV1RemoveHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/beta/transactions/user_insights/v1/get',
    postBetaTransactionsUserInsightsV1GetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/beta/ewa_report/v1/get',
    postBetaEwaReportV1GetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/beta/cash_advance/income_insights/v1/get',
    postBetaCashAdvanceIncomeInsightsV1GetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/beta/issues/v1/get',
    postBetaIssuesV1GetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/beta/issues/v1/list',
    postBetaIssuesV1ListHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/beta/issues/v1/match',
    postBetaIssuesV1MatchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/beta/issues/v1/subscribe',
    postBetaIssuesV1SubscribeHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/beta/issues/v1/unsubscribe',
    postBetaIssuesV1UnsubscribeHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/beta/partner/customer/v1/create',
    postBetaPartnerCustomerV1CreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/beta/partner/customer/v1/get',
    postBetaPartnerCustomerV1GetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/beta/partner/customer/v1/update',
    postBetaPartnerCustomerV1UpdateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/beta/partner/customer/v1/enable',
    postBetaPartnerCustomerV1EnableHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
