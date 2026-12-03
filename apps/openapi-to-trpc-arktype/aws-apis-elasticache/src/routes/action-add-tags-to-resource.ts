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
        Version: "'2015-02-02'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionAddTagsToResource: t.procedure
    .input(type({ Action: "'AddTagsToResource'", Version: "'2015-02-02'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
