import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListNotificationsOutputSchema } from '../components'

const t = initTRPC.create()

export const notificationsRouter = t.router({
  postNotifications: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        'WorkloadId?': type('string')
          .and(/[0-9a-f]{32}/)
          .describe(
            'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
          ),
      }),
    )
    .output(ListNotificationsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
