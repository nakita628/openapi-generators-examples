import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { PaginationSchema, PolicySchema, ReactionSchema } from '../components'

const t = initTRPC.create()

export const reactionsListRouter = t.router({
  postReactionsList: t.procedure
    .input(
      type(PaginationSchema).and(
        type({
          commentId: type('string.uuid').describe(
            'Identifier for the comment to list reactions for.',
          ),
        }),
      ),
    )
    .output(
      type({
        'data?': type(ReactionSchema).array(),
        'pagination?': PaginationSchema,
        'policies?': type(PolicySchema).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
