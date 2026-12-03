import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DescribeWorldTemplateResponseSchema } from '../components'

const t = initTRPC.create()

export const describeWorldTemplateRouter = t.router({
  postDescribeWorldTemplate: t.procedure
    .input(
      type({
        template: type('string')
          .and(/arn:.*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1224 || ctx.mustBe('at most 1224 characters'))
          .describe('The Amazon Resource Name (arn) of the world template you want to describe.'),
      }),
    )
    .output(DescribeWorldTemplateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
