import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DescribeWorldExportJobResponseSchema } from '../components'

const t = initTRPC.create()

export const describeWorldExportJobRouter = t.router({
  postDescribeWorldExportJob: t.procedure
    .input(
      type({
        job: type('string')
          .and(/arn:.*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1224 || ctx.mustBe('at most 1224 characters'))
          .describe('The Amazon Resource Name (arn) of the world export job to describe.'),
      }),
    )
    .output(DescribeWorldExportJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
