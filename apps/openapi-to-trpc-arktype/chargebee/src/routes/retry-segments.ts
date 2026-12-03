import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { RetrySegmentSchema } from '../components'

const t = initTRPC.create()

export const retrySegmentsRouter = t.router({
  getRetrySegmentsRetrySegmentId: t.procedure
    .input(
      type({
        'invoice_id?': type('string').narrow(
          (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
        ),
        'retry-segment-id': 'string',
      }),
    )
    .output(
      type({
        retry_segment: RetrySegmentSchema.describe('Resource object representing retry_segment'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
