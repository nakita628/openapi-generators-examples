import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { TagKeySchema } from '../components'

const t = initTRPC.create()

export const ActionUntagResourceRouter = t.router({
  getActionUntagResource: t.procedure
    .input(
      type({
        ResourceARN: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
        TagKeys: type(TagKeySchema).array(),
        Action: "'UntagResource'",
        Version: "'2010-08-01'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionUntagResource: t.procedure
    .input(type({ Action: "'UntagResource'", Version: "'2010-08-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
