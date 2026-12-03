import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ResourceArnSchema, TagSchema } from '../components'

const t = initTRPC.create()

export const ActionAddTagsRouter = t.router({
  getActionAddTags: t.procedure
    .input(
      type({
        ResourceArns: type(ResourceArnSchema).array(),
        Tags: type(type(TagSchema).array()).and(type('unknown[] >= 1')),
        Action: "'AddTags'",
        Version: "'2015-12-01'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionAddTags: t.procedure
    .input(type({ Action: "'AddTags'", Version: "'2015-12-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
