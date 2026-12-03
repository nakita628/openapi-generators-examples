import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { CommentSchema, PaginationSchema, PolicySchema, SortingSchema } from '../components'

const t = initTRPC.create()

export const commentsListRouter = t.router({
  postCommentsList: t.procedure
    .input(
      type(type(PaginationSchema).and(SortingSchema)).and(
        type({
          'documentId?': type('string.uuid').describe('Filter to a specific document'),
          'collectionId?': type('string.uuid').describe('Filter to a specific collection'),
          'includeAnchorText?': type('boolean').describe(
            'Include the document text that the comment is anchored to, if any, in the response.',
          ),
        }),
      ),
    )
    .output(
      type({
        'data?': type(CommentSchema).array(),
        'policies?': type(PolicySchema).array(),
        'pagination?': PaginationSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
