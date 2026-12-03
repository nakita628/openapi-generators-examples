import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { GetListElementsResultSchema, NoDashIdentifierSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSHawksNestServiceFacadeGetListElementsRouter = t.router({
  postXAmzTargetAWSHawksNestServiceFacadeGetListElements: t.procedure
    .input(
      type({
        'maxResults?': 'string',
        'nextToken?': 'string',
        name: type(NoDashIdentifierSchema).and(type('unknown').describe(' The name of the list. ')),
      }),
    )
    .output(GetListElementsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
