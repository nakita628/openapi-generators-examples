import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ToggleWebhookNotificationsSchema, TopicsValueSchema } from '../components'

const t = initTRPC.create()

export const notificationsRouter = t.router({
  putNotificationsWebhooks: t.procedure
    .input(
      type({
        'enabled?': type('boolean').describe(
          'Enable or disable webhook notifications on the project',
        ),
        'topics?': type(TopicsValueSchema)
          .array()
          .describe('List of topics to send notifications for'),
        'source_id?': type('string').describe('The Hookdeck Source to send the webhook to'),
        '+': 'reject',
      }),
    )
    .output(ToggleWebhookNotificationsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
