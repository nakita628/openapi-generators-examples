import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { NoticelistIdSchema, NoticelistSchema } from '../components'

const t = initTRPC.create()

export const noticelistsRouter = t.router({
  getNoticelists: t.procedure
    .output(type(type({ 'Noticelist?': NoticelistSchema })).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNoticelistsViewNoticelistId: t.procedure
    .input(type({ noticelistId: NoticelistIdSchema }))
    .output(type({ 'Noticelist?': NoticelistSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNoticelistsToggleEnableNoticelistId: t.procedure
    .input(type({ noticelistId: NoticelistIdSchema }))
    .output(
      type({
        'saved?': 'boolean',
        'success?': 'boolean',
        'name?': 'string',
        'message?': 'string',
        'url?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNoticelistsUpdate: t.procedure
    .output(
      type({
        'saved?': 'boolean',
        'success?': 'boolean',
        'name?': 'string',
        'message?': 'string',
        'url?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
