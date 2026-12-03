import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ResourceArnSchema, TagKeySchema } from '../components'

const t = initTRPC.create()

export const ActionRemoveTagsRouter = t.router({
  getActionRemoveTags: t.procedure
    .input(
      type({
        ResourceArns: type(ResourceArnSchema).array(),
        TagKeys: type(TagKeySchema).array(),
        Action: "'RemoveTags'",
        Version: "'2015-12-01'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionRemoveTags: t.procedure
    .input(type({ Action: "'RemoveTags'", Version: "'2015-12-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
