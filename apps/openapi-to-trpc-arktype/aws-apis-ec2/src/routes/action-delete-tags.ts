import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { TagSchema, TaggableResourceIdSchema } from '../components'

const t = initTRPC.create()

export const ActionDeleteTagsRouter = t.router({
  getActionDeleteTags: t.procedure
    .input(
      type({
        'DryRun?': 'boolean',
        ResourceId: type(TaggableResourceIdSchema).array(),
        'Tag?': type(type(TagSchema).and('unknown')).array(),
        Action: "'DeleteTags'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteTags: t.procedure
    .input(type({ Action: "'DeleteTags'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
