import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { StringSchema } from '../components'

const t = initTRPC.create()

export const ActionRemoveTagsFromResourceRouter = t.router({
  getActionRemoveTagsFromResource: t.procedure
    .input(
      type({
        ResourceName: 'string',
        TagKeys: type(StringSchema).array(),
        Action: "'RemoveTagsFromResource'",
        Version: "'2015-02-02'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionRemoveTagsFromResource: t.procedure
    .input(type({ Action: "'RemoveTagsFromResource'", Version: "'2015-02-02'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
