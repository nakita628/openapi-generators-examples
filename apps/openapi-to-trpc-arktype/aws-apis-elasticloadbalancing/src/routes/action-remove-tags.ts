import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { AccessPointNameSchema, TagKeyOnlySchema } from '../components'

const t = initTRPC.create()

export const ActionRemoveTagsRouter = t.router({
  getActionRemoveTags: t.procedure
    .input(
      type({
        LoadBalancerNames: type(AccessPointNameSchema).array(),
        Tags: type(type(TagKeyOnlySchema).array()).and(type('unknown[] >= 1')),
        Action: "'RemoveTags'",
        Version: "'2012-06-01'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionRemoveTags: t.procedure
    .input(type({ Action: "'RemoveTags'", Version: "'2012-06-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
