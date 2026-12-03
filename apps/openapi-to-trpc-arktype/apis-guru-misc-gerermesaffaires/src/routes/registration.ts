import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const registrationRouter = t.router({
  getRegistration: t.procedure
    .input(type({ Code: 'string' }))
    .output(type(type({ 'Message?': 'string' })).or(type({ 'url?': 'string' })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRegistration: t.procedure
    .input(type({ 'Code?': 'string', 'Secret?': 'string' }))
    .output(type({ 'Private?': type({ 'FolderId?': 'string', 'SpaceId?': 'string' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
