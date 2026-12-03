import { Hono } from 'hono'
import {
  postCraMonitoringInsightsSubscribeHandler,
  postCraMonitoringInsightsUnsubscribeHandler,
  postCraMonitoringInsightsGetHandler,
  postCraPartnerInsightsGetHandler,
  postCraCheckReportIncomeInsightsGetHandler,
  postCraCheckReportBaseReportGetHandler,
  postCraCheckReportPdfGetHandler,
  postCraCheckReportCreateHandler,
  postCraCheckReportPartnerInsightsGetHandler,
  postCraCheckReportCashflowInsightsGetHandler,
  postCraCheckReportLendScoreGetHandler,
  postCraCheckReportNetworkInsightsGetHandler,
  postCraCheckReportVerificationGetHandler,
  postCraCheckReportVerificationPdfGetHandler,
  postCraLoansApplicationsRegisterHandler,
  postCraLoansRegisterHandler,
  postCraLoansUpdateHandler,
  postCraLoansUnregisterHandler,
  postCraServicingSubscriptionCreateHandler,
  postCraServicingSubscriptionDeleteHandler,
  postCraServicingSubscriptionGetHandler,
  postCraServicingSubscriptionListHandler,
  postCraServicingSubscriptionUpdateHandler,
  postCraReportCreateHandler,
  postCraReportGetHandler,
  postCraCreditProfileReportGetHandler,
} from '../routes'

export const craHandler = new Hono()
  .post(
    '/cra/monitoring_insights/subscribe',
    postCraMonitoringInsightsSubscribeHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/cra/monitoring_insights/unsubscribe',
    postCraMonitoringInsightsUnsubscribeHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/cra/monitoring_insights/get',
    postCraMonitoringInsightsGetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/cra/partner_insights/get',
    postCraPartnerInsightsGetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/cra/check_report/income_insights/get',
    postCraCheckReportIncomeInsightsGetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/cra/check_report/base_report/get',
    postCraCheckReportBaseReportGetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/cra/check_report/pdf/get',
    postCraCheckReportPdfGetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/cra/check_report/create',
    postCraCheckReportCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/cra/check_report/partner_insights/get',
    postCraCheckReportPartnerInsightsGetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/cra/check_report/cashflow_insights/get',
    postCraCheckReportCashflowInsightsGetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/cra/check_report/lend_score/get',
    postCraCheckReportLendScoreGetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/cra/check_report/network_insights/get',
    postCraCheckReportNetworkInsightsGetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/cra/check_report/verification/get',
    postCraCheckReportVerificationGetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/cra/check_report/verification/pdf/get',
    postCraCheckReportVerificationPdfGetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/cra/loans/applications/register',
    postCraLoansApplicationsRegisterHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/cra/loans/register',
    postCraLoansRegisterHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/cra/loans/update',
    postCraLoansUpdateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/cra/loans/unregister',
    postCraLoansUnregisterHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/cra/servicing/subscription/create',
    postCraServicingSubscriptionCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/cra/servicing/subscription/delete',
    postCraServicingSubscriptionDeleteHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/cra/servicing/subscription/get',
    postCraServicingSubscriptionGetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/cra/servicing/subscription/list',
    postCraServicingSubscriptionListHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/cra/servicing/subscription/update',
    postCraServicingSubscriptionUpdateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/cra/report/create',
    postCraReportCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/cra/report/get',
    postCraReportGetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/cra/credit_profile/report/get',
    postCraCreditProfileReportGetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
