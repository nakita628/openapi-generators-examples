import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { GetListsMetadataResultSchema, NoDashIdentifierSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSHawksNestServiceFacadeGetListsMetadataRouter = t.router({
  postXAmzTargetAWSHawksNestServiceFacadeGetListsMetadata: t.procedure
    .input(
      type({
        'maxResults?': 'string',
        'nextToken?': 'string',
        'name?': type(NoDashIdentifierSchema).and(
          type('unknown').describe(' The name of the list. '),
        ),
      }),
    )
    .output(GetListsMetadataResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
