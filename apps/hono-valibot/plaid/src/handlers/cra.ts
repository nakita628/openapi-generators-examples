import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import {
  CraMonitoringInsightsSubscribeRequestSchema,
  CraMonitoringInsightsUnsubscribeRequestSchema,
  CraMonitoringInsightsGetRequestSchema,
  CraCheckReportPDFGetRequestSchema,
  CraCheckReportBaseReportGetRequestSchema,
  CraCheckReportIncomeInsightsGetRequestSchema,
  CraCheckReportCreateRequestSchema,
  CraPartnerInsightsGetRequestSchema,
  CraCheckReportPartnerInsightsGetRequestSchema,
  CraCheckReportCashflowInsightsGetRequestSchema,
  CraCheckReportLendScoreGetRequestSchema,
  CraCheckReportNetworkInsightsGetRequestSchema,
  CraCheckReportVerificationGetRequestSchema,
  CraCheckReportVerificationPdfGetRequestSchema,
  CraLoansApplicationsRegisterRequestSchema,
  CRALoansRegisterRequestSchema,
  CraLoansUpdateRequestSchema,
  CraLoansUnregisterRequestSchema,
  CraCreditProfileReportGetRequestSchema,
  CraReportCreateRequestSchema,
  CraReportGetRequestSchema,
  CraServicingSubscriptionCreateRequestSchema,
  CraServicingSubscriptionDeleteRequestSchema,
  CraServicingSubscriptionGetRequestSchema,
  CraServicingSubscriptionListRequestSchema,
  CraServicingSubscriptionUpdateRequestSchema,
} from '../components'

export const craHandler = new Hono()
  .post(
    '/cra/monitoring_insights/subscribe',
    sValidator('json', CraMonitoringInsightsSubscribeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cra/monitoring_insights/unsubscribe',
    sValidator('json', CraMonitoringInsightsUnsubscribeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cra/monitoring_insights/get',
    sValidator('json', CraMonitoringInsightsGetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cra/partner_insights/get',
    sValidator('json', CraPartnerInsightsGetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cra/check_report/income_insights/get',
    sValidator('json', CraCheckReportIncomeInsightsGetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cra/check_report/base_report/get',
    sValidator('json', CraCheckReportBaseReportGetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cra/check_report/pdf/get',
    sValidator('json', CraCheckReportPDFGetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cra/check_report/create',
    sValidator('json', CraCheckReportCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cra/check_report/partner_insights/get',
    sValidator('json', CraCheckReportPartnerInsightsGetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cra/check_report/cashflow_insights/get',
    sValidator('json', CraCheckReportCashflowInsightsGetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cra/check_report/lend_score/get',
    sValidator('json', CraCheckReportLendScoreGetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cra/check_report/network_insights/get',
    sValidator('json', CraCheckReportNetworkInsightsGetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cra/check_report/verification/get',
    sValidator('json', CraCheckReportVerificationGetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cra/check_report/verification/pdf/get',
    sValidator('json', CraCheckReportVerificationPdfGetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cra/loans/applications/register',
    sValidator('json', CraLoansApplicationsRegisterRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/cra/loans/register', sValidator('json', CRALoansRegisterRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/cra/loans/update', sValidator('json', CraLoansUpdateRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/cra/loans/unregister', sValidator('json', CraLoansUnregisterRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/cra/servicing/subscription/create',
    sValidator('json', CraServicingSubscriptionCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cra/servicing/subscription/delete',
    sValidator('json', CraServicingSubscriptionDeleteRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cra/servicing/subscription/get',
    sValidator('json', CraServicingSubscriptionGetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cra/servicing/subscription/list',
    sValidator('json', CraServicingSubscriptionListRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cra/servicing/subscription/update',
    sValidator('json', CraServicingSubscriptionUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/cra/report/create', sValidator('json', CraReportCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/cra/report/get', sValidator('json', CraReportGetRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/cra/credit_profile/report/get',
    sValidator('json', CraCreditProfileReportGetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
