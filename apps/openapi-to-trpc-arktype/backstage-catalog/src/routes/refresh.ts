import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const refreshRouter = t.router({
  postRefresh: t.procedure
    .input(
      type({
        'authorizationToken?': 'string',
        entityRef: type('string').describe(
          'The reference to a single entity that should be refreshed',
        ),
        '+': 'reject',
      }).describe('Options for requesting a refresh of entities in the catalog.'),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
