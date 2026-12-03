import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const usersNotificationsUnsubscribeHandler = new Hono().post(
  '/users.notificationsUnsubscribe',
  tbValidator(
    'json',
    Type.Object({
      eventType: Type.Optional(
        Type.Union(
          [
            Type.Literal('documents.publish'),
            Type.Literal('documents.update'),
            Type.Literal('documents.add_user'),
            Type.Literal('collections.add_user'),
            Type.Literal('revisions.create'),
            Type.Literal('collections.create'),
            Type.Literal('comments.create'),
            Type.Literal('comments.resolve'),
            Type.Literal('reactions.create'),
            Type.Literal('documents.mentioned'),
            Type.Literal('comments.mentioned'),
            Type.Literal('documents.group_mentioned'),
            Type.Literal('comments.group_mentioned'),
            Type.Literal('emails.invite_accepted'),
            Type.Literal('emails.onboarding'),
            Type.Literal('emails.features'),
            Type.Literal('emails.export_completed'),
            Type.Literal('access_requests.create'),
          ],
          { description: 'The notification event type to unsubscribe from.' },
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
