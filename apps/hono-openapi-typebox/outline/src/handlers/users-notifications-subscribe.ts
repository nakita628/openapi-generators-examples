import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  UserSchema,
  ValidationResponse,
  UnauthorizedResponse,
  UnauthenticatedResponse,
  RateLimitedResponse,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(Type.Object({ data: Type.Optional(UserSchema) }))),
          },
        },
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
    toStandardSchemaV1(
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
            { description: 'The notification event type to subscribe to.' },
          ),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
