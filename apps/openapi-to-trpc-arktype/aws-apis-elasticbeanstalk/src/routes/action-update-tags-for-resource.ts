import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { TagKeySchema, TagSchema } from '../components'

const t = initTRPC.create()

export const ActionUpdateTagsForResourceRouter = t.router({
  getActionUpdateTagsForResource: t.procedure
    .input(
      type({
        ResourceArn: 'string',
        'TagsToAdd?': type(TagSchema).array(),
        'TagsToRemove?': type(TagKeySchema).array(),
        Action: "'UpdateTagsForResource'",
        Version: "'2010-12-01'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionUpdateTagsForResource: t.procedure
    .input(type({ Action: "'UpdateTagsForResource'", Version: "'2010-12-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
