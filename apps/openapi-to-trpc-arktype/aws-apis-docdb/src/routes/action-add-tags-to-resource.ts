import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { TagSchema } from '../components'

const t = initTRPC.create()

export const ActionAddTagsToResourceRouter = t.router({
  getActionAddTagsToResource: t.procedure
    .input(
      type({
        ResourceName: 'string',
        Tags: type(type(TagSchema).and('unknown')).array(),
        Action: "'AddTagsToResource'",
        Version: "'2014-10-31'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionAddTagsToResource: t.procedure
    .input(type({ Action: "'AddTagsToResource'", Version: "'2014-10-31'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
