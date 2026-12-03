import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const collectionsDeleteRouter = t.router({
  postCollectionsDelete: t.procedure
    .input(
      type({
        id: 'string.uuid',
        'reason?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'),
          ),
        )
          .or('null')
          .describe(
            'An optional reason for deleting the collection. This is stored and returned as `deprecatedReason`.',
          ),
      }),
    )
    .output(type({ 'success?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
