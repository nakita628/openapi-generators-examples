import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListTargetsForPolicyResponseSchema, PolicyIdSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSOrganizationsV20161128ListTargetsForPolicyRouter = t.router({
  postXAmzTargetAWSOrganizationsV20161128ListTargetsForPolicy: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        PolicyId: type(PolicyIdSchema).and(
          type('unknown').describe(
            '<p>The unique identifier (ID) of the policy whose attachments you want to know.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> for a policy ID string requires "p-" followed by from 8 to 128 lowercase or uppercase letters, digits, or the underscore character (_).</p>',
          ),
        ),
      }),
    )
    .output(ListTargetsForPolicyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
