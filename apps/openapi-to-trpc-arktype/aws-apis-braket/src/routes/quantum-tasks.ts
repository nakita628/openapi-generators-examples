import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { SearchQuantumTasksFilterSchema, SearchQuantumTasksResponseSchema } from '../components'

const t = initTRPC.create()

export const quantumTasksRouter = t.router({
  postQuantumTasks: t.procedure
    .input(
      type({
        'maxResults?': 'string',
        'nextToken?': 'string',
        filters: type(type(SearchQuantumTasksFilterSchema).array())
          .and(type('0 <= unknown[] <= 10'))
          .describe('Array of <code>SearchQuantumTasksFilter</code> objects.'),
      }),
    )
    .output(SearchQuantumTasksResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
