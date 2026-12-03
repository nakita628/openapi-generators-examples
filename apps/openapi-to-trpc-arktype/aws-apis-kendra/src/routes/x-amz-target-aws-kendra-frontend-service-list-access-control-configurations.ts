import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { IndexIdSchema, ListAccessControlConfigurationsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSKendraFrontendServiceListAccessControlConfigurationsRouter = t.router({
  postXAmzTargetAWSKendraFrontendServiceListAccessControlConfigurations: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        IndexId: type(IndexIdSchema).and(
          type('unknown').describe(
            'The identifier of the index for the access control configuration.',
          ),
        ),
      }),
    )
    .output(ListAccessControlConfigurationsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
