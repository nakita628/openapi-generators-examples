import { initTRPC, TRPCError } from '@trpc/server'
import {
  CRALoansRegisterRequestSchema,
  CraCheckReportBaseReportGetRequestSchema,
  CraCheckReportBaseReportGetResponseSchema,
  CraCheckReportCashflowInsightsGetRequestSchema,
  CraCheckReportCashflowInsightsGetResponseSchema,
  CraCheckReportCreateRequestSchema,
  CraCheckReportCreateResponseSchema,
  CraCheckReportIncomeInsightsGetRequestSchema,
  CraCheckReportIncomeInsightsGetResponseSchema,
  CraCheckReportLendScoreGetRequestSchema,
  CraCheckReportLendScoreGetResponseSchema,
  CraCheckReportNetworkInsightsGetRequestSchema,
  CraCheckReportNetworkInsightsGetResponseSchema,
  CraCheckReportPDFGetRequestSchema,
  CraCheckReportPartnerInsightsGetRequestSchema,
  CraCheckReportPartnerInsightsGetResponseSchema,
  CraCheckReportVerificationGetRequestSchema,
  CraCheckReportVerificationGetResponseSchema,
  CraCheckReportVerificationPdfGetRequestSchema,
  CraCreditProfileReportGetRequestSchema,
  CraCreditProfileReportGetResponseSchema,
  CraLoanUnregisterResponseSchema,
  CraLoansApplicationsRegisterRequestSchema,
  CraLoansApplicationsRegisterResponseSchema,
  CraLoansRegisterResponseSchema,
  CraLoansUnregisterRequestSchema,
  CraLoansUpdateRequestSchema,
  CraLoansUpdateResponseSchema,
  CraMonitoringInsightsGetRequestSchema,
  CraMonitoringInsightsGetResponseSchema,
  CraMonitoringInsightsSubscribeRequestSchema,
  CraMonitoringInsightsSubscribeResponseSchema,
  CraMonitoringInsightsUnsubscribeRequestSchema,
  CraMonitoringInsightsUnsubscribeResponseSchema,
  CraPartnerInsightsGetRequestSchema,
  CraPartnerInsightsGetResponseSchema,
  CraReportCreateRequestSchema,
  CraReportCreateResponseSchema,
  CraReportGetRequestSchema,
  CraReportGetResponseSchema,
  CraServicingSubscriptionCreateRequestSchema,
  CraServicingSubscriptionCreateResponseSchema,
  CraServicingSubscriptionDeleteRequestSchema,
  CraServicingSubscriptionDeleteResponseSchema,
  CraServicingSubscriptionGetRequestSchema,
  CraServicingSubscriptionGetResponseSchema,
  CraServicingSubscriptionListRequestSchema,
  CraServicingSubscriptionListResponseSchema,
  CraServicingSubscriptionUpdateRequestSchema,
  CraServicingSubscriptionUpdateResponseSchema,
} from '../components'

const t = initTRPC.create()

export const craRouter = t.router({
  postCraMonitoringInsightsSubscribe: t.procedure
    .input(CraMonitoringInsightsSubscribeRequestSchema)
    .output(CraMonitoringInsightsSubscribeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCraMonitoringInsightsUnsubscribe: t.procedure
    .input(CraMonitoringInsightsUnsubscribeRequestSchema)
    .output(CraMonitoringInsightsUnsubscribeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCraMonitoringInsightsGet: t.procedure
    .input(CraMonitoringInsightsGetRequestSchema)
    .output(CraMonitoringInsightsGetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCraPartnerInsightsGet: t.procedure
    .input(CraPartnerInsightsGetRequestSchema)
    .output(CraPartnerInsightsGetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCraCheckReportIncomeInsightsGet: t.procedure
    .input(CraCheckReportIncomeInsightsGetRequestSchema)
    .output(CraCheckReportIncomeInsightsGetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCraCheckReportBaseReportGet: t.procedure
    .input(CraCheckReportBaseReportGetRequestSchema)
    .output(CraCheckReportBaseReportGetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCraCheckReportPdfGet: t.procedure.input(CraCheckReportPDFGetRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postCraCheckReportCreate: t.procedure
    .input(CraCheckReportCreateRequestSchema)
    .output(CraCheckReportCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCraCheckReportPartnerInsightsGet: t.procedure
    .input(CraCheckReportPartnerInsightsGetRequestSchema)
    .output(CraCheckReportPartnerInsightsGetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCraCheckReportCashflowInsightsGet: t.procedure
    .input(CraCheckReportCashflowInsightsGetRequestSchema)
    .output(CraCheckReportCashflowInsightsGetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCraCheckReportLendScoreGet: t.procedure
    .input(CraCheckReportLendScoreGetRequestSchema)
    .output(CraCheckReportLendScoreGetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCraCheckReportNetworkInsightsGet: t.procedure
    .input(CraCheckReportNetworkInsightsGetRequestSchema)
    .output(CraCheckReportNetworkInsightsGetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCraCheckReportVerificationGet: t.procedure
    .input(CraCheckReportVerificationGetRequestSchema)
    .output(CraCheckReportVerificationGetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCraCheckReportVerificationPdfGet: t.procedure
    .input(CraCheckReportVerificationPdfGetRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCraLoansApplicationsRegister: t.procedure
    .input(CraLoansApplicationsRegisterRequestSchema)
    .output(CraLoansApplicationsRegisterResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCraLoansRegister: t.procedure
    .input(CRALoansRegisterRequestSchema)
    .output(CraLoansRegisterResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCraLoansUpdate: t.procedure
    .input(CraLoansUpdateRequestSchema)
    .output(CraLoansUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCraLoansUnregister: t.procedure
    .input(CraLoansUnregisterRequestSchema)
    .output(CraLoanUnregisterResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCraServicingSubscriptionCreate: t.procedure
    .input(CraServicingSubscriptionCreateRequestSchema)
    .output(CraServicingSubscriptionCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCraServicingSubscriptionDelete: t.procedure
    .input(CraServicingSubscriptionDeleteRequestSchema)
    .output(CraServicingSubscriptionDeleteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCraServicingSubscriptionGet: t.procedure
    .input(CraServicingSubscriptionGetRequestSchema)
    .output(CraServicingSubscriptionGetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCraServicingSubscriptionList: t.procedure
    .input(CraServicingSubscriptionListRequestSchema)
    .output(CraServicingSubscriptionListResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCraServicingSubscriptionUpdate: t.procedure
    .input(CraServicingSubscriptionUpdateRequestSchema)
    .output(CraServicingSubscriptionUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCraReportCreate: t.procedure
    .input(CraReportCreateRequestSchema)
    .output(CraReportCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCraReportGet: t.procedure
    .input(CraReportGetRequestSchema)
    .output(CraReportGetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCraCreditProfileReportGet: t.procedure
    .input(CraCreditProfileReportGetRequestSchema)
    .output(CraCreditProfileReportGetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
