import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1Correlation: t.procedure
    .input(type({ 'tokens?': 'string', 'limit?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Indices: t.procedure
    .input(
      type({
        'exchanges?': 'string',
        'timeHorizon?': 'string',
        'lowCap?': 'string',
        'startDate?': 'string',
        'endDate?': 'string',
        'limit?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1InvestorGrades: t.procedure
    .input(
      type({
        'tokens?': 'string',
        'startDate?': 'string',
        'endDate?': 'string',
        'limit?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1MarketIndicator: t.procedure
    .input(type({ 'startDate?': 'string', 'endDate?': 'string', 'limit?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Price: t.procedure
    .input(
      type({
        'tokens?': 'string',
        'startDate?': 'string',
        'endDate?': 'string',
        'limit?': 'string',
        'page?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PricePrediction: t.procedure
    .input(type({ 'tokens?': 'string', 'date?': 'string', 'limit?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1QuantmetricsTier1: t.procedure
    .input(type({ 'tokens?': 'string', 'date?': 'string', 'limit?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1QuantmetricsTier2: t.procedure
    .input(type({ 'tokens?': 'string', 'date?': 'string', 'limit?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ResistanceSupport: t.procedure
    .input(
      type({
        'tokens?': 'string',
        'startDate?': 'string',
        'endDate?': 'string',
        'limit?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ScenarioAnalysis: t.procedure
    .input(type({ 'tokens?': 'string', 'limit?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Sentiments: t.procedure
    .input(
      type({
        'tokens?': 'string',
        'startDate?': 'string',
        'endDate?': 'string',
        'limit?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Tokens: t.procedure
    .input(type({ 'token_ids?': 'string', 'token_names?': 'string', 'token_symbols?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TraderGrades: t.procedure
    .input(
      type({
        'tokens?': 'string',
        'startDate?': 'string',
        'endDate?': 'string',
        'limit?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TradingIndicator: t.procedure
    .input(type({ 'tokens?': 'string', 'limit?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
