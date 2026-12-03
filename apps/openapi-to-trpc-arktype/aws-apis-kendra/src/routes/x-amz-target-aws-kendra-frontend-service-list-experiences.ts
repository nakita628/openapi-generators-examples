import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { IndexIdSchema, ListExperiencesResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSKendraFrontendServiceListExperiencesRouter = t.router({
  postXAmzTargetAWSKendraFrontendServiceListExperiences: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        IndexId: type(IndexIdSchema).and(
          type('unknown').describe(
            'The identifier of the index for your Amazon Kendra experience.',
          ),
        ),
      }),
    )
    .output(ListExperiencesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
