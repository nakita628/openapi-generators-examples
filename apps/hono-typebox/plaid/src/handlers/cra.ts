import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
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
    tbValidator('json', CraMonitoringInsightsSubscribeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cra/monitoring_insights/unsubscribe',
    tbValidator('json', CraMonitoringInsightsUnsubscribeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cra/monitoring_insights/get',
    tbValidator('json', CraMonitoringInsightsGetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cra/partner_insights/get',
    tbValidator('json', CraPartnerInsightsGetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cra/check_report/income_insights/get',
    tbValidator('json', CraCheckReportIncomeInsightsGetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cra/check_report/base_report/get',
    tbValidator('json', CraCheckReportBaseReportGetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cra/check_report/pdf/get',
    tbValidator('json', CraCheckReportPDFGetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cra/check_report/create',
    tbValidator('json', CraCheckReportCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cra/check_report/partner_insights/get',
    tbValidator('json', CraCheckReportPartnerInsightsGetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cra/check_report/cashflow_insights/get',
    tbValidator('json', CraCheckReportCashflowInsightsGetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cra/check_report/lend_score/get',
    tbValidator('json', CraCheckReportLendScoreGetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cra/check_report/network_insights/get',
    tbValidator('json', CraCheckReportNetworkInsightsGetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cra/check_report/verification/get',
    tbValidator('json', CraCheckReportVerificationGetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cra/check_report/verification/pdf/get',
    tbValidator('json', CraCheckReportVerificationPdfGetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cra/loans/applications/register',
    tbValidator('json', CraLoansApplicationsRegisterRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/cra/loans/register', tbValidator('json', CRALoansRegisterRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/cra/loans/update', tbValidator('json', CraLoansUpdateRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/cra/loans/unregister', tbValidator('json', CraLoansUnregisterRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/cra/servicing/subscription/create',
    tbValidator('json', CraServicingSubscriptionCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cra/servicing/subscription/delete',
    tbValidator('json', CraServicingSubscriptionDeleteRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cra/servicing/subscription/get',
    tbValidator('json', CraServicingSubscriptionGetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cra/servicing/subscription/list',
    tbValidator('json', CraServicingSubscriptionListRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cra/servicing/subscription/update',
    tbValidator('json', CraServicingSubscriptionUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/cra/report/create', tbValidator('json', CraReportCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/cra/report/get', tbValidator('json', CraReportGetRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/cra/credit_profile/report/get',
    tbValidator('json', CraCreditProfileReportGetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
