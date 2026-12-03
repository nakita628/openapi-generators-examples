import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { GetEventTypesResultSchema, IdentifierSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSHawksNestServiceFacadeGetEventTypesRouter = t.router({
  postXAmzTargetAWSHawksNestServiceFacadeGetEventTypes: t.procedure
    .input(
      type({
        'maxResults?': 'string',
        'nextToken?': 'string',
        'name?': type(IdentifierSchema).and(type('unknown').describe('The name.')),
      }),
    )
    .output(GetEventTypesResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
