import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { CommentSchema, PolicySchema } from '../components'

const t = initTRPC.create()

export const commentsUpdateRouter = t.router({
  postCommentsUpdate: t.procedure
    .input(
      type({
        id: 'string.uuid',
        'data?': type({}).describe('The body of the comment.'),
        'text?': type('string')
          .narrow(
            (data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'),
          )
          .describe('The body of the comment in markdown.'),
      }),
    )
    .output(type({ 'data?': CommentSchema, 'policies?': type(PolicySchema).array() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
