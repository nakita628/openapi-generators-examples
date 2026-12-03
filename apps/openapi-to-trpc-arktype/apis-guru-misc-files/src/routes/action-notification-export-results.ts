import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ActionNotificationExportResultEntitySchema } from '../components'

const t = initTRPC.create()

export const actionNotificationExportResultsRouter = t.router({
  getActionNotificationExportResults: t.procedure
    .input(
      type({
        'user_id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'cursor?': 'string',
        'per_page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        action_notification_export_id:
          'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(type(ActionNotificationExportResultEntitySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
