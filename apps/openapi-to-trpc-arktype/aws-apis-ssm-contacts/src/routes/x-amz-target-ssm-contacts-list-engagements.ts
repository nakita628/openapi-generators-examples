import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { IncidentIdSchema, ListEngagementsResultSchema, TimeRangeSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSSMContactsListEngagementsRouter = t.router({
  postXAmzTargetSSMContactsListEngagements: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        'IncidentId?': type(IncidentIdSchema).and(
          type('unknown').describe(
            "The Amazon Resource Name (ARN) of the incident you're listing engagements for.",
          ),
        ),
        'TimeRangeValue?': type(TimeRangeSchema).and(
          type('unknown').describe('The time range to lists engagements for an incident.'),
        ),
      }),
    )
    .output(ListEngagementsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
