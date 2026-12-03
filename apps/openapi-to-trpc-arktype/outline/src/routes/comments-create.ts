import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { CommentSchema } from '../components'

const t = initTRPC.create()

export const commentsCreateRouter = t.router({
  postCommentsCreate: t.procedure
    .input(
      type({
        'id?': 'string.uuid',
        documentId: 'string.uuid',
        'parentCommentId?': 'string.uuid',
        'data?': type({}).describe('The body of the comment.'),
        'text?': type('string')
          .narrow(
            (data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'),
          )
          .describe('The body of the comment in markdown.'),
        'anchorText?': type('string').describe(
          "Plain text substring to anchor the comment to as an inline comment. The first occurrence in the document's plain text is used unless disambiguated by `anchorPrefix` and/or `anchorSuffix`.",
        ),
        'anchorPrefix?': type('string').describe(
          'Text immediately preceding `anchorText`, used to disambiguate between multiple occurrences. Requires `anchorText`.',
        ),
        'anchorSuffix?': type('string').describe(
          'Text immediately following `anchorText`, used to disambiguate between multiple occurrences. Requires `anchorText`.',
        ),
      }),
    )
    .output(type({ 'data?': CommentSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
