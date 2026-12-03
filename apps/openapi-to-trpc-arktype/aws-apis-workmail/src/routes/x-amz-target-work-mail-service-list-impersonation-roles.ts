import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListImpersonationRolesResponseSchema, OrganizationIdSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkMailServiceListImpersonationRolesRouter = t.router({
  postXAmzTargetWorkMailServiceListImpersonationRoles: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        OrganizationId: type(OrganizationIdSchema).and(
          type('unknown').describe(
            'The WorkMail organization to which the listed impersonation roles belong.',
          ),
        ),
      }),
    )
    .output(ListImpersonationRolesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
