import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const publicRouter = t.router({
  getPublicLists: t.procedure
    .output(type(type({ 'uuid?': 'string', 'name?': 'string' })).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPublicSubscription: t.procedure
    .input(type({ 'name?': 'string', 'email?': 'string', 'list_uuids?': 'string[]' }))
    .output(type({ 'has_optin?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
