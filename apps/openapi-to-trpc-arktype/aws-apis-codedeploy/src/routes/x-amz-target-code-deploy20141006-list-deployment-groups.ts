import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ApplicationNameSchema, ListDeploymentGroupsOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeDeploy20141006ListDeploymentGroupsRouter = t.router({
  postXAmzTargetCodeDeploy20141006ListDeploymentGroups: t.procedure
    .input(
      type({
        'nextToken?': 'string',
        applicationName: type(ApplicationNameSchema).and(
          type('unknown').describe(
            'The name of an CodeDeploy application associated with the IAM user or Amazon Web Services account.',
          ),
        ),
      }),
    )
    .output(ListDeploymentGroupsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
