import { initTRPC, TRPCError } from '@trpc/server'
import {
  BetaCashAdvanceIncomeInsightsV1GetRequestSchema,
  BetaCashAdvanceIncomeInsightsV1GetResponseSchema,
  BetaEwaReportV1GetRequestSchema,
  BetaEwaReportV1GetResponseSchema,
  BetaIssuesV1GetRequestSchema,
  BetaIssuesV1GetResponseSchema,
  BetaIssuesV1ListRequestSchema,
  BetaIssuesV1ListResponseSchema,
  BetaIssuesV1MatchRequestSchema,
  BetaIssuesV1MatchResponseSchema,
  BetaIssuesV1SubscribeRequestSchema,
  BetaIssuesV1SubscribeResponseSchema,
  BetaIssuesV1UnsubscribeRequestSchema,
  BetaIssuesV1UnsubscribeResponseSchema,
  BetaPartnerCustomerV1CreateRequestSchema,
  BetaPartnerCustomerV1CreateResponseSchema,
  BetaPartnerCustomerV1EnableRequestSchema,
  BetaPartnerCustomerV1EnableResponseSchema,
  BetaPartnerCustomerV1GetRequestSchema,
  BetaPartnerCustomerV1GetResponseSchema,
  BetaPartnerCustomerV1UpdateRequestSchema,
  BetaPartnerCustomerV1UpdateResponseSchema,
  BetaWebhookEventsListRequestSchema,
  BetaWebhookEventsListResponseSchema,
  CreditBankEmploymentGetRequestSchema,
  CreditBankEmploymentGetResponseSchema,
  TransactionsRulesCreateRequestSchema,
  TransactionsRulesCreateResponseSchema,
  TransactionsRulesListRequestSchema,
  TransactionsRulesListResponseSchema,
  TransactionsRulesRemoveRequestSchema,
  TransactionsRulesRemoveResponseSchema,
  TransactionsUserInsightsGetRequestSchema,
  TransactionsUserInsightsGetResponseSchema,
} from '../components'

const t = initTRPC.create()

export const betaRouter = t.router({
  postBetaWebhookEventsList: t.procedure
    .input(BetaWebhookEventsListRequestSchema)
    .output(BetaWebhookEventsListResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBetaCreditV1BankEmploymentGet: t.procedure
    .input(CreditBankEmploymentGetRequestSchema)
    .output(CreditBankEmploymentGetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBetaTransactionsRulesV1Create: t.procedure
    .input(TransactionsRulesCreateRequestSchema)
    .output(TransactionsRulesCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBetaTransactionsRulesV1List: t.procedure
    .input(TransactionsRulesListRequestSchema)
    .output(TransactionsRulesListResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBetaTransactionsRulesV1Remove: t.procedure
    .input(TransactionsRulesRemoveRequestSchema)
    .output(TransactionsRulesRemoveResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBetaTransactionsUserInsightsV1Get: t.procedure
    .input(TransactionsUserInsightsGetRequestSchema)
    .output(TransactionsUserInsightsGetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBetaEwaReportV1Get: t.procedure
    .input(BetaEwaReportV1GetRequestSchema)
    .output(BetaEwaReportV1GetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBetaCashAdvanceIncomeInsightsV1Get: t.procedure
    .input(BetaCashAdvanceIncomeInsightsV1GetRequestSchema)
    .output(BetaCashAdvanceIncomeInsightsV1GetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBetaIssuesV1Get: t.procedure
    .input(BetaIssuesV1GetRequestSchema)
    .output(BetaIssuesV1GetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBetaIssuesV1List: t.procedure
    .input(BetaIssuesV1ListRequestSchema)
    .output(BetaIssuesV1ListResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBetaIssuesV1Match: t.procedure
    .input(BetaIssuesV1MatchRequestSchema)
    .output(BetaIssuesV1MatchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBetaIssuesV1Subscribe: t.procedure
    .input(BetaIssuesV1SubscribeRequestSchema)
    .output(BetaIssuesV1SubscribeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBetaIssuesV1Unsubscribe: t.procedure
    .input(BetaIssuesV1UnsubscribeRequestSchema)
    .output(BetaIssuesV1UnsubscribeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBetaPartnerCustomerV1Create: t.procedure
    .input(BetaPartnerCustomerV1CreateRequestSchema)
    .output(BetaPartnerCustomerV1CreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBetaPartnerCustomerV1Get: t.procedure
    .input(BetaPartnerCustomerV1GetRequestSchema)
    .output(BetaPartnerCustomerV1GetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBetaPartnerCustomerV1Update: t.procedure
    .input(BetaPartnerCustomerV1UpdateRequestSchema)
    .output(BetaPartnerCustomerV1UpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBetaPartnerCustomerV1Enable: t.procedure
    .input(BetaPartnerCustomerV1EnableRequestSchema)
    .output(BetaPartnerCustomerV1EnableResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
