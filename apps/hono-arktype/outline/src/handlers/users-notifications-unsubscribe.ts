import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const usersNotificationsUnsubscribeHandler = new Hono().post(
  '/users.notificationsUnsubscribe',
  sValidator(
    'json',
    type({
      'eventType?': type
        .enumerated(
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
        )
        .describe('The notification event type to unsubscribe from.'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
