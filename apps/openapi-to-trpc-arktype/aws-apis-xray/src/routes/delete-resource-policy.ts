import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DeleteResourcePolicyResultSchema } from '../components'

const t = initTRPC.create()

export const DeleteResourcePolicyRouter = t.router({
  postDeleteResourcePolicy: t.procedure
    .input(
      type({
        PolicyName: type('string')
          .and(/[\w+=,.@-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe('The name of the resource policy to delete.'),
        'PolicyRevisionId?': type('string').describe(
          'Specifies a specific policy revision to delete. Provide a <code>PolicyRevisionId</code> to ensure an atomic delete operation. If the provided revision id does not match the latest policy revision id, an <code>InvalidPolicyRevisionIdException</code> exception is returned. ',
        ),
      }),
    )
    .output(DeleteResourcePolicyResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
