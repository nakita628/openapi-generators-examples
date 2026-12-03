import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { GetEntityTypesResultSchema, IdentifierSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSHawksNestServiceFacadeGetEntityTypesRouter = t.router({
  postXAmzTargetAWSHawksNestServiceFacadeGetEntityTypes: t.procedure
    .input(
      type({
        'maxResults?': 'string',
        'nextToken?': 'string',
        'name?': type(IdentifierSchema).and(type('unknown').describe('The name.')),
      }),
    )
    .output(GetEntityTypesResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
