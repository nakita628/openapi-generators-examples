import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { CommentSchema, PolicySchema } from '../components'

const t = initTRPC.create()

export const commentsInfoRouter = t.router({
  postCommentsInfo: t.procedure
    .input(
      type({
        id: 'string.uuid',
        'includeAnchorText?': type('boolean').describe(
          'Include the document text that the comment is anchored to, if any, in the response.',
        ),
      }),
    )
    .output(type({ 'data?': CommentSchema, 'policies?': type(PolicySchema).array() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
