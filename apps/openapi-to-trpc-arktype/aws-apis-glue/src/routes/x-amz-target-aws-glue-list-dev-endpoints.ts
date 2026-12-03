import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListDevEndpointsResponseSchema, TagsMapSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueListDevEndpointsRouter = t.router({
  postXAmzTargetAWSGlueListDevEndpoints: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        'Tags?': type(TagsMapSchema).and(
          type('unknown').describe('Specifies to return only these tagged resources.'),
        ),
      }),
    )
    .output(ListDevEndpointsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
