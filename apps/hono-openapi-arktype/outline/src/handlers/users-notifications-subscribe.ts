import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  UserSchema,
  ValidationResponse,
  UnauthorizedResponse,
  UnauthenticatedResponse,
  RateLimitedResponse,
} from '../components'

export const usersNotificationsSubscribeHandler = new Hono().post(
  '/users.notificationsSubscribe',
  describeRoute({
    tags: ['Users'],
    summary: 'Subscribe to a notification type',
    description:
      'Enable a specific type of notification for the authenticated user. This controls which events the user receives email and in-app notifications for.',
    responses: {
      '200': {
        description: 'OK',
        content: { 'application/json': { schema: resolver(type({ 'data?': UserSchema })) } },
      },
      '400': ValidationResponse,
      '401': UnauthenticatedResponse,
      '403': UnauthorizedResponse,
      '429': RateLimitedResponse,
    },
    operationId: 'usersNotificationsSubscribe',
  }),
  validator(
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
        .describe('The notification event type to subscribe to.'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
