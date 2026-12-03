import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ListLogPatternsResponseSchema,
  LogPatternSetNameSchema,
  ResourceGroupNameSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetEC2WindowsBarleyServiceListLogPatternsRouter = t.router({
  postXAmzTargetEC2WindowsBarleyServiceListLogPatterns: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        ResourceGroupName: type(ResourceGroupNameSchema).and(
          type('unknown').describe('The name of the resource group.'),
        ),
        'PatternSetName?': type(LogPatternSetNameSchema).and(
          type('unknown').describe('The name of the log pattern set.'),
        ),
      }),
    )
    .output(ListLogPatternsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
