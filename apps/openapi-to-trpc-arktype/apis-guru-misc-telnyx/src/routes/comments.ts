import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { CommentSchema, PaginationMetaSchema, ReadCommentSchema } from '../components'

const t = initTRPC.create()

export const commentsRouter = t.router({
  getComments: t.procedure
    .input(type({ 'filter[comment_record_type]': 'string', 'filter[comment_record_id]': 'string' }))
    .output(type({ 'data?': type(CommentSchema).array(), 'meta?': PaginationMetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postComments: t.procedure
    .input(CommentSchema)
    .output(type({ 'data?': type(CommentSchema).and(type({})) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommentsId: t.procedure
    .input(type({ id: 'string' }))
    .output(type({ 'data?': type(CommentSchema).and(type({})) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCommentsIdRead: t.procedure
    .input(type({ id: 'string' }))
    .output(type({ 'data?': type(ReadCommentSchema).and(type({})) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
