import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const qshowRouter = t.router({
  getQshow: t.procedure.input(type({ id: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putQshow: t.procedure
    .input(type({ title: 'string', 'description?': 'string', 'tags?': 'string[]' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteQshow: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchQshow: t.procedure
    .input(
      type({ id: 'string', 'title?': 'string', 'description?': 'string', 'tags?': 'string[]' }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQshowList: t.procedure
    .input(
      type({
        'start?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'public?': 'boolean',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQshowQuotes: t.procedure.input(type({ id: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postQshowQuotesAdd: t.procedure.input(type({ id: 'string', quoteid: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postQshowQuotesRemove: t.procedure
    .input(type({ id: 'string', quoteid: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
