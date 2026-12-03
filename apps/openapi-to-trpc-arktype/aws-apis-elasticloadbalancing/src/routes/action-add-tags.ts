import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { AccessPointNameSchema, TagSchema } from '../components'

const t = initTRPC.create()

export const ActionAddTagsRouter = t.router({
  getActionAddTags: t.procedure
    .input(
      type({
        LoadBalancerNames: type(AccessPointNameSchema).array(),
        Tags: type(type(TagSchema).array()).and(type('unknown[] >= 1')),
        Action: "'AddTags'",
        Version: "'2012-06-01'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionAddTags: t.procedure
    .input(type({ Action: "'AddTags'", Version: "'2012-06-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
