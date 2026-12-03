import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const noticesRouter = t.router({
  getNotices: t.procedure
    .input(type({ 'include_hidden?': 'boolean' }))
    .output(type('unknown'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNoticesStats: t.procedure.output(type('unknown')).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getNoticesMutedChecks: t.procedure.output(type('unknown')).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteNoticesHidden: t.procedure.output(type('unknown')).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postNoticesNoticeIdAcknowledge: t.procedure
    .input(type({ notice_id: 'string' }))
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNoticesNoticeIdMute: t.procedure
    .input(type({ notice_id: 'string' }))
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteNoticesNoticeIdHidden: t.procedure
    .input(type({ notice_id: 'string' }))
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
