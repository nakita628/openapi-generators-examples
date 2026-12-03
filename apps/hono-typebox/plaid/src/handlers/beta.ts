import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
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
    tbValidator('json', BetaWebhookEventsListRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/beta/credit/v1/bank_employment/get',
    tbValidator('json', CreditBankEmploymentGetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/beta/transactions/rules/v1/create',
    tbValidator('json', TransactionsRulesCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/beta/transactions/rules/v1/list',
    tbValidator('json', TransactionsRulesListRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/beta/transactions/rules/v1/remove',
    tbValidator('json', TransactionsRulesRemoveRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/beta/transactions/user_insights/v1/get',
    tbValidator('json', TransactionsUserInsightsGetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/beta/ewa_report/v1/get', tbValidator('json', BetaEwaReportV1GetRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/beta/cash_advance/income_insights/v1/get',
    tbValidator('json', BetaCashAdvanceIncomeInsightsV1GetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/beta/issues/v1/get', tbValidator('json', BetaIssuesV1GetRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/beta/issues/v1/list', tbValidator('json', BetaIssuesV1ListRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/beta/issues/v1/match', tbValidator('json', BetaIssuesV1MatchRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/beta/issues/v1/subscribe',
    tbValidator('json', BetaIssuesV1SubscribeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/beta/issues/v1/unsubscribe',
    tbValidator('json', BetaIssuesV1UnsubscribeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/beta/partner/customer/v1/create',
    tbValidator('json', BetaPartnerCustomerV1CreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/beta/partner/customer/v1/get',
    tbValidator('json', BetaPartnerCustomerV1GetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/beta/partner/customer/v1/update',
    tbValidator('json', BetaPartnerCustomerV1UpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/beta/partner/customer/v1/enable',
    tbValidator('json', BetaPartnerCustomerV1EnableRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
