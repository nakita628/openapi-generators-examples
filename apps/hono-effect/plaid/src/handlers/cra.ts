import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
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
    sValidator('json', Schema.toStandardSchemaV1(CraMonitoringInsightsSubscribeRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cra/monitoring_insights/unsubscribe',
    sValidator('json', Schema.toStandardSchemaV1(CraMonitoringInsightsUnsubscribeRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cra/monitoring_insights/get',
    sValidator('json', Schema.toStandardSchemaV1(CraMonitoringInsightsGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cra/partner_insights/get',
    sValidator('json', Schema.toStandardSchemaV1(CraPartnerInsightsGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cra/check_report/income_insights/get',
    sValidator('json', Schema.toStandardSchemaV1(CraCheckReportIncomeInsightsGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cra/check_report/base_report/get',
    sValidator('json', Schema.toStandardSchemaV1(CraCheckReportBaseReportGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cra/check_report/pdf/get',
    sValidator('json', Schema.toStandardSchemaV1(CraCheckReportPDFGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cra/check_report/create',
    sValidator('json', Schema.toStandardSchemaV1(CraCheckReportCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cra/check_report/partner_insights/get',
    sValidator('json', Schema.toStandardSchemaV1(CraCheckReportPartnerInsightsGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cra/check_report/cashflow_insights/get',
    sValidator('json', Schema.toStandardSchemaV1(CraCheckReportCashflowInsightsGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cra/check_report/lend_score/get',
    sValidator('json', Schema.toStandardSchemaV1(CraCheckReportLendScoreGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cra/check_report/network_insights/get',
    sValidator('json', Schema.toStandardSchemaV1(CraCheckReportNetworkInsightsGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cra/check_report/verification/get',
    sValidator('json', Schema.toStandardSchemaV1(CraCheckReportVerificationGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cra/check_report/verification/pdf/get',
    sValidator('json', Schema.toStandardSchemaV1(CraCheckReportVerificationPdfGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cra/loans/applications/register',
    sValidator('json', Schema.toStandardSchemaV1(CraLoansApplicationsRegisterRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cra/loans/register',
    sValidator('json', Schema.toStandardSchemaV1(CRALoansRegisterRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cra/loans/update',
    sValidator('json', Schema.toStandardSchemaV1(CraLoansUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cra/loans/unregister',
    sValidator('json', Schema.toStandardSchemaV1(CraLoansUnregisterRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cra/servicing/subscription/create',
    sValidator('json', Schema.toStandardSchemaV1(CraServicingSubscriptionCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cra/servicing/subscription/delete',
    sValidator('json', Schema.toStandardSchemaV1(CraServicingSubscriptionDeleteRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cra/servicing/subscription/get',
    sValidator('json', Schema.toStandardSchemaV1(CraServicingSubscriptionGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cra/servicing/subscription/list',
    sValidator('json', Schema.toStandardSchemaV1(CraServicingSubscriptionListRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cra/servicing/subscription/update',
    sValidator('json', Schema.toStandardSchemaV1(CraServicingSubscriptionUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cra/report/create',
    sValidator('json', Schema.toStandardSchemaV1(CraReportCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cra/report/get',
    sValidator('json', Schema.toStandardSchemaV1(CraReportGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cra/credit_profile/report/get',
    sValidator('json', Schema.toStandardSchemaV1(CraCreditProfileReportGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
