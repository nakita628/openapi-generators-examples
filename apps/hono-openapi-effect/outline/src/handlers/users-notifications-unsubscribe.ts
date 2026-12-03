import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  UserSchema,
  ValidationResponse,
  UnauthorizedResponse,
  UnauthenticatedResponse,
  RateLimitedResponse,
} from '../components'

export const usersNotificationsUnsubscribeHandler = new Hono().post(
  '/users.notificationsUnsubscribe',
  describeRoute({
    tags: ['Users'],
    summary: 'Unsubscribe from a notification type',
    description: 'Disable a specific type of notification for the authenticated user.',
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(UserSchema) })),
            ),
          },
        },
      },
      '400': ValidationResponse,
      '401': UnauthenticatedResponse,
      '403': UnauthorizedResponse,
      '429': RateLimitedResponse,
    },
    operationId: 'usersNotificationsUnsubscribe',
  }),
  validator(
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
