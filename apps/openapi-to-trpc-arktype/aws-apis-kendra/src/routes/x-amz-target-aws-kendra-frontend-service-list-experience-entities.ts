import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ExperienceIdSchema,
  IndexIdSchema,
  ListExperienceEntitiesResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSKendraFrontendServiceListExperienceEntitiesRouter = t.router({
  postXAmzTargetAWSKendraFrontendServiceListExperienceEntities: t.procedure
    .input(
      type({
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
    .output(ListExperienceEntitiesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
