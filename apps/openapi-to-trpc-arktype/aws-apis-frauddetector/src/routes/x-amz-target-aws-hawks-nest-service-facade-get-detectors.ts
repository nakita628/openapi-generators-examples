import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { GetDetectorsResultSchema, IdentifierSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSHawksNestServiceFacadeGetDetectorsRouter = t.router({
  postXAmzTargetAWSHawksNestServiceFacadeGetDetectors: t.procedure
    .input(
      type({
        'maxResults?': 'string',
        'nextToken?': 'string',
        'detectorId?': type(IdentifierSchema).and(type('unknown').describe('The detector ID.')),
      }),
    )
    .output(GetDetectorsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
