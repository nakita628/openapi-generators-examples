import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListProjectPoliciesResponseSchema, ProjectArnSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRekognitionServiceListProjectPoliciesRouter = t.router({
  postXAmzTargetRekognitionServiceListProjectPolicies: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        ProjectArn: type(ProjectArnSchema).and(
          type('unknown').describe(
            'The ARN of the project for which you want to list the project policies.',
          ),
        ),
      }),
    )
    .output(ListProjectPoliciesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
