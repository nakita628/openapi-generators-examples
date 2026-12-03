import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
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
    sValidator('json', BetaWebhookEventsListRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/beta/credit/v1/bank_employment/get',
    sValidator('json', CreditBankEmploymentGetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/beta/transactions/rules/v1/create',
    sValidator('json', TransactionsRulesCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/beta/transactions/rules/v1/list',
    sValidator('json', TransactionsRulesListRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/beta/transactions/rules/v1/remove',
    sValidator('json', TransactionsRulesRemoveRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/beta/transactions/user_insights/v1/get',
    sValidator('json', TransactionsUserInsightsGetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/beta/ewa_report/v1/get', sValidator('json', BetaEwaReportV1GetRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/beta/cash_advance/income_insights/v1/get',
    sValidator('json', BetaCashAdvanceIncomeInsightsV1GetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/beta/issues/v1/get', sValidator('json', BetaIssuesV1GetRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/beta/issues/v1/list', sValidator('json', BetaIssuesV1ListRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/beta/issues/v1/match', sValidator('json', BetaIssuesV1MatchRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/beta/issues/v1/subscribe',
    sValidator('json', BetaIssuesV1SubscribeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/beta/issues/v1/unsubscribe',
    sValidator('json', BetaIssuesV1UnsubscribeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/beta/partner/customer/v1/create',
    sValidator('json', BetaPartnerCustomerV1CreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/beta/partner/customer/v1/get',
    sValidator('json', BetaPartnerCustomerV1GetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/beta/partner/customer/v1/update',
    sValidator('json', BetaPartnerCustomerV1UpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/beta/partner/customer/v1/enable',
    sValidator('json', BetaPartnerCustomerV1EnableRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
