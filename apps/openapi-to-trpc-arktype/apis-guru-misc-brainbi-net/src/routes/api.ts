import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiAnalyzePricing: t.procedure.input(type({ 'url?': 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiCustomers: t.procedure.input(type({ '?': 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiLogin: t.procedure
    .input(type({ 'email?': 'string', 'password?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLogout: t.procedure.input(type({ 'email?': 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiOrders: t.procedure.input(type({ '?': 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteApiOrders1137: t.procedure.input(type({ '?': 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiProducts: t.procedure.input(type({ '?': 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteApiProducts1137: t.procedure.input(type({ '?': 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiRegister: t.procedure
    .input(
      type({
        'first_name?': 'string',
        'last_name?': 'string',
        'company_name?': 'string',
        'shop_url?': 'string',
        'email?': 'string',
        'store_name?': 'string',
        'store_url?': 'string',
        'password?': 'string',
        'fromuser?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiRegisterWoocommerce: t.procedure
    .input(
      type({
        'first_name?': 'string',
        'last_name?': 'string',
        'company_name?': 'string',
        'shop_url?': 'string',
        'email?': 'string',
        'store_name?': 'string',
        'store_url?': 'string',
        'password?': 'string',
        'fromuser?': 'string',
        'api_url?': 'string',
        'consumer_key?': 'string',
        'consumer_secret?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRule: t.procedure.input(type({ '?': 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiRuleRuleData1: t.procedure.input(type({ '?': 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiRuleRuleData1Latest: t.procedure.input(type({ '?': 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiSeoRankingLatest: t.procedure.input(type({ '?': 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
