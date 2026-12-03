import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListTagsForResourceResponseSchema } from '../components'

const t = initTRPC.create()

export const tagsArnRouter = t.router({
  getTagsArn: t.procedure
    .input(
      type({
        arn: type('string')
          .and(/^arn[\/\:\-\_\.a-zA-Z0-9]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
      }),
    )
    .output(ListTagsForResourceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
