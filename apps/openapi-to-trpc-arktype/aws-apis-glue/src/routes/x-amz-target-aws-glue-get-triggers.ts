import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { GetTriggersResponseSchema, NameStringSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueGetTriggersRouter = t.router({
  postXAmzTargetAWSGlueGetTriggers: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        'DependentJobName?': type(NameStringSchema).and(
          type('unknown').describe(
            'The name of the job to retrieve triggers for. The trigger that can start this job is returned, and if there is no such trigger, all triggers are returned.',
          ),
        ),
      }),
    )
    .output(GetTriggersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
