import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ImportStatusSchema } from '../components'

const t = initTRPC.create()

export const importRouter = t.router({
  getImportSubscribers: t.procedure.output(type({ 'data?': ImportStatusSchema })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postImportSubscribers: t.procedure.output(type({ 'data?': ImportStatusSchema })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteImportSubscribers: t.procedure
    .output(type({ 'data?': ImportStatusSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getImportSubscribersLogs: t.procedure.output(type({ 'data?': 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
