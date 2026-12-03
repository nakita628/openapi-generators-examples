import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const lookupRouter = t.router({
  postLookup: t.procedure
    .input(type({ type: 'string', number: 'string[]', 'json?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLookupCnam: t.procedure.input(type({ number: 'string[]' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postLookupFormat: t.procedure.input(type({ number: 'string[]' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postLookupHlr: t.procedure.input(type({ number: 'string[]' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postLookupMnp: t.procedure.input(type({ number: 'string[]', 'json?': 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
