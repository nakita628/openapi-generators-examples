import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const usersNotificationsUnsubscribeHandler = new Hono().post(
  '/users.notificationsUnsubscribe',
  sValidator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        eventType: Schema.optionalKey(
          Schema.Literals([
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
          ]).annotate({ description: 'The notification event type to unsubscribe from.' }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
