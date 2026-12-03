import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { TagSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateOrUpdateTagsRouter = t.router({
  getActionCreateOrUpdateTags: t.procedure
    .input(
      type({
        Tags: type(TagSchema).array(),
        Action: "'CreateOrUpdateTags'",
        Version: "'2011-01-01'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateOrUpdateTags: t.procedure
    .input(type({ Action: "'CreateOrUpdateTags'", Version: "'2011-01-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
