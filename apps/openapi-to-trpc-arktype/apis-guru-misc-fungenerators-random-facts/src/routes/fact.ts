import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const factRouter = t.router({
  getFact: t.procedure.input(type({ 'id?': 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putFact: t.procedure
    .input(type({ fact: 'string', category: 'string', subcategory: 'string', tags: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFact: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getFactCategories: t.procedure.input(type({ 'start?': 'number.integer' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getFactFod: t.procedure.input(type({ 'category?': 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getFactFodCategories: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getFactNumbers: t.procedure.input(type({ number: 'number.integer' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getFactOnthisdayBorn: t.procedure
    .input(type({ 'month?': 'string', 'day?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFactOnthisdayDied: t.procedure
    .input(type({ 'month?': 'string', 'day?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFactOnthisdayEvent: t.procedure
    .input(type({ 'month?': 'string', 'day?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFactRandom: t.procedure
    .input(type({ 'category?': 'string', 'subcategory?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFactSearch: t.procedure
    .input(type({ 'query?': 'string', 'category?': 'string', 'subcategory?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
