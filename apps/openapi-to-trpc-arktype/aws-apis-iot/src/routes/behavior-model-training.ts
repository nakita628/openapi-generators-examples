import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { GetBehaviorModelTrainingSummariesResponseSchema } from '../components'

const t = initTRPC.create()

export const behaviorModelTrainingRouter = t.router({
  getBehaviorModelTrainingSummaries: t.procedure
    .input(
      type({
        'securityProfileName?': type('string')
          .and(/[a-zA-Z0-9:_-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        'maxResults?': 'number.integer >= 1 & number.integer <= 10',
        'nextToken?': 'string',
      }),
    )
    .output(GetBehaviorModelTrainingSummariesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
