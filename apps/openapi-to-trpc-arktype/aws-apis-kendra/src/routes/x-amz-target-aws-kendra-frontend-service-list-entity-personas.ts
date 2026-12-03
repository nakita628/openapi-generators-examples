import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ExperienceIdSchema, IndexIdSchema, ListEntityPersonasResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSKendraFrontendServiceListEntityPersonasRouter = t.router({
  postXAmzTargetAWSKendraFrontendServiceListEntityPersonas: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        Id: type(ExperienceIdSchema).and(
          type('unknown').describe('The identifier of your Amazon Kendra experience.'),
        ),
        IndexId: type(IndexIdSchema).and(
          type('unknown').describe(
            'The identifier of the index for your Amazon Kendra experience.',
          ),
        ),
      }),
    )
    .output(ListEntityPersonasResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
