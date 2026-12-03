import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const notificationsJsonRouter = t.router({
  getNotificationsJson: t.procedure
    .output(
      type({
        'load_more_notifications?': 'string',
        'notifications?': type(
          type({
            'created_at?': 'string',
            'data?': type({
              'badge_id?': 'number.integer',
              'badge_name?': 'string',
              'badge_slug?': 'string',
              'badge_title?': 'boolean',
              'username?': 'string',
            }),
            'id?': 'number.integer',
            'notification_type?': 'number.integer',
            'post_number?': 'string | null',
            'read?': 'boolean',
            'slug?': 'string | null',
            'topic_id?': 'number.integer | null',
            'user_id?': 'number.integer',
          }),
        ).array(),
        'seen_notification_id?': 'number.integer',
        'total_rows_notifications?': 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
