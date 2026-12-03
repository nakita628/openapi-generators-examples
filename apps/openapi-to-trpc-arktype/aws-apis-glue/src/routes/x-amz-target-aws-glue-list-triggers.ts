import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListTriggersResponseSchema, NameStringSchema, TagsMapSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueListTriggersRouter = t.router({
  postXAmzTargetAWSGlueListTriggers: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        'DependentJobName?': type(NameStringSchema).and(
          type('unknown').describe(
            ' The name of the job for which to retrieve triggers. The trigger that can start this job is returned. If there is no such trigger, all triggers are returned.',
          ),
        ),
        'Tags?': type(TagsMapSchema).and(
          type('unknown').describe('Specifies to return only these tagged resources.'),
        ),
      }),
    )
    .output(ListTriggersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
