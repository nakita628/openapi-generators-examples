import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ComponentNameSchema,
  EndTimeSchema,
  ListProblemsResponseSchema,
  ResourceGroupNameSchema,
  StartTimeSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetEC2WindowsBarleyServiceListProblemsRouter = t.router({
  postXAmzTargetEC2WindowsBarleyServiceListProblems: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        'ResourceGroupName?': type(ResourceGroupNameSchema).and(
          type('unknown').describe('The name of the resource group.'),
        ),
        'StartTime?': type(StartTimeSchema).and(
          type('unknown').describe(
            "The time when the problem was detected, in epoch seconds. If you don't specify a time frame for the request, problems within the past seven days are returned.",
          ),
        ),
        'EndTime?': type(EndTimeSchema).and(
          type('unknown').describe(
            'The time when the problem ended, in epoch seconds. If not specified, problems within the past seven days are returned.',
          ),
        ),
        'ComponentName?': type(ComponentNameSchema).and(
          type('unknown').describe(' The name of the component. '),
        ),
      }),
    )
    .output(ListProblemsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
