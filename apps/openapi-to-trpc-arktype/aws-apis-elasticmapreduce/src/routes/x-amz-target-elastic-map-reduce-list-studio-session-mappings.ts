import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  IdentityTypeSchema,
  ListStudioSessionMappingsOutputSchema,
  XmlStringMaxLen256Schema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetElasticMapReduceListStudioSessionMappingsRouter = t.router({
  postXAmzTargetElasticMapReduceListStudioSessionMappings: t.procedure
    .input(
      type({
        'Marker?': 'string',
        'StudioId?': type(XmlStringMaxLen256Schema).and(
          type('unknown').describe('The ID of the Amazon EMR Studio.'),
        ),
        'IdentityType?': type(IdentityTypeSchema).and(
          type('unknown').describe(
            'Specifies whether to return session mappings for users or groups. If not specified, the results include session mapping details for both users and groups.',
          ),
        ),
      }),
    )
    .output(ListStudioSessionMappingsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
