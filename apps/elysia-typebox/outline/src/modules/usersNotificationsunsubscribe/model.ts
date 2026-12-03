import { t, type UnwrapSchema } from 'elysia'
import { UserSchema } from '../../components/schemas'

export const UsersNotificationsunsubscribeModel = {
  usersNotificationsUnsubscribeBody: t.Object({
    eventType: t.Optional(
      t.UnionEnum(
        [
          'documents.publish',
          'documents.update',
          'documents.add_user',
          'collections.add_user',
          'revisions.create',
          'collections.create',
          'comments.create',
          'comments.resolve',
          'reactions.create',
          'documents.mentioned',
          'comments.mentioned',
          'documents.group_mentioned',
          'comments.group_mentioned',
          'emails.invite_accepted',
          'emails.onboarding',
          'emails.features',
          'emails.export_completed',
          'access_requests.create',
        ],
        { description: 'The notification event type to unsubscribe from.', default: undefined },
      ),
    ),
  }),
  usersNotificationsUnsubscribeResponse200: t.Object({ data: t.Optional(UserSchema) }),
  usersNotificationsUnsubscribeResponse429: t.Object({
    ok: t.Optional(t.Boolean({ example: false })),
    error: t.Optional(t.String({ example: 'rate_limit_exceeded' })),
    status: t.Optional(t.Number({ example: 429 })),
  }),
} as const

export type UsersNotificationsunsubscribeModel = {
  [k in keyof typeof UsersNotificationsunsubscribeModel]: UnwrapSchema<
    (typeof UsersNotificationsunsubscribeModel)[k]
  >
}
