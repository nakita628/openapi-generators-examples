import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  SourceServerIDSchema,
  TagValueSchema,
  TerminateTargetInstancesResponseSchema,
} from '../components'

const t = initTRPC.create()

export const TerminateTargetInstancesRouter = t.router({
  postTerminateTargetInstances: t.procedure
    .input(
      type({
        sourceServerIDs: type(type(SourceServerIDSchema).array())
          .and(type('1 <= unknown[] <= 200'))
          .describe('Terminate Target instance by Source Server IDs.'),
        'tags?': type({ '[string]': TagValueSchema }).describe(
          'Terminate Target instance by Tags.',
        ),
      }),
    )
    .output(TerminateTargetInstancesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
