import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListRealtimeContactAnalysisSegmentsResponseSchema } from '../components'

const t = initTRPC.create()

export const realtimeContactAnalysisRouter = t.router({
  postRealtimeContactAnalysisAnalysisSegments: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        InstanceId: type('string')
          .and(/.*\S.*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The identifier of the Amazon Connect instance.'),
        ContactId: type('string')
          .and(/.*\S.*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The identifier of the contact.'),
      }),
    )
    .output(ListRealtimeContactAnalysisSegmentsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
