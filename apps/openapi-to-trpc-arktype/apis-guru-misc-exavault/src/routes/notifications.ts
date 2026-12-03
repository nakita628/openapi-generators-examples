import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  EmptyResponseSchema,
  NotificationCollectionResponseSchema,
  NotificationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const notificationsRouter = t.router({
  getNotifications: t.procedure
    .input(
      type({
        'type?':
          "'file' | 'folder' | 'shared_folder' | 'send_receipt' | 'share_receipt' | 'file_drop'",
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'sort?': 'string',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'include?': "'resource' | 'share' | 'user'",
        'action?': "'connect' | 'download' | 'upload' | 'delete' | 'all'",
      }),
    )
    .output(NotificationCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNotifications: t.procedure
    .input(
      type({
        action: type("'upload' | 'download' | 'delete' | 'all'").describe(
          'Type of action be notified about. Notifications will only be fired for the given type of action. Valid choices are **upload**, **download**, **delete** or **all** (upload/download/delete)',
        ),
        'message?': type('string').describe('Custom message to include in notification emails.'),
        'recipients?': type('string.email[]').describe(
          "Email addresses to send notification emails to. If not specified, sends to the current user's email address.",
        ),
        resource: type('string').describe(
          'Resources for this notification. See details on [how to specify resources](#section/Identifying-Resources) above.',
        ),
        sendEmail: type('boolean').describe(
          'Set to true if the user should be notified by email when the notification is triggered.',
        ),
        type: type("'file' | 'folder'").describe(
          "What kind of notification you're making. Valid choices are:\n\n- **file** to monitor activity for a file resource\n- **folder** to monitor activity for a folder resource",
        ),
        usernames: type('string[]').describe(
          "Determines which users' actions should trigger the notification. \n\nRather than listing  individual users, you can also use 3 special options:\n\n- **notice\\_user\\_all** for activity by any user or share recipient\n- **notice\\_user\\_all\\_users** for activity only by user accounts\n- **notice\\_user\\_all\\_recipient** for activity only by share recipients",
        ),
      }),
    )
    .output(NotificationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNotificationsId: t.procedure
    .input(type({ id: 'number.integer', 'include?': 'string' }))
    .output(NotificationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteNotificationsId: t.procedure
    .input(type({ id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(EmptyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchNotificationsId: t.procedure
    .input(
      type({
        id: 'number.integer',
        'action?': type("'upload' | 'download' | 'delete' | 'all'").describe(
          'Type of action be notified about. Notifications will only be sent for the given type of action. Valid choices are **upload**, **download**, **delete** or **all** (upload/download/delete)',
        ),
        'message?': type('string').describe(
          'Custom message to insert into the notification emails, along with the matching activity.',
        ),
        'recipients?': type('string.email[]').describe(
          "Email addresses to send notification emails to. If empty, sends to the current user's email address.",
        ),
        'sendEmail?': type('boolean').describe(
          'Whether an email should be sent to the recipients when matching activity happens.',
        ),
        'usernames?': type('string[]').describe(
          "Determines which users' actions should trigger the notification. \n\nRather than listing  individual users, you can also use 3 special options:\n\n- **notice\\_user\\_all** for activity by any user or share recipient\n- **notice\\_user\\_all\\_users** for activity only by user accounts\n- **notice\\_user\\_all\\_recipients** for activity only by share recipients",
        ),
      }),
    )
    .output(NotificationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
