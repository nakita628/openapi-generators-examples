import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListMailboxExportJobsResponseSchema, OrganizationIdSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkMailServiceListMailboxExportJobsRouter = t.router({
  postXAmzTargetWorkMailServiceListMailboxExportJobs: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        OrganizationId: type(OrganizationIdSchema).and(
          type('unknown').describe('The organization ID.'),
        ),
      }),
    )
    .output(ListMailboxExportJobsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
