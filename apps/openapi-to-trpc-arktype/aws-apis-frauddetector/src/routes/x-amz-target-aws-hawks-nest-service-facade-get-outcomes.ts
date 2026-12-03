import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { GetOutcomesResultSchema, IdentifierSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSHawksNestServiceFacadeGetOutcomesRouter = t.router({
  postXAmzTargetAWSHawksNestServiceFacadeGetOutcomes: t.procedure
    .input(
      type({
        'maxResults?': 'string',
        'nextToken?': 'string',
        'name?': type(IdentifierSchema).and(
          type('unknown').describe('The name of the outcome or outcomes to get.'),
        ),
      }),
    )
    .output(GetOutcomesResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
