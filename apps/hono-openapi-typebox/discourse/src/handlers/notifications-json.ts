import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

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

export const notificationsJsonHandler = new Hono().get(
  '/notifications.json',
  describeRoute({
    summary: 'Get the notifications that belong to the current user',
    tags: ['Notifications'],
    operationId: 'getNotifications',
    responses: {
      '200': {
        description: 'notifications',
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object({
                  notifications: Type.Optional(
                    Type.Array(
                      Type.Object({
                        id: Type.Optional(Type.Integer()),
                        user_id: Type.Optional(Type.Integer()),
                        notification_type: Type.Optional(Type.Integer()),
                        read: Type.Optional(Type.Boolean()),
                        created_at: Type.Optional(Type.String()),
                        post_number: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
                        topic_id: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
                        slug: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                        data: Type.Optional(
                          Type.Object({
                            badge_id: Type.Optional(Type.Integer()),
                            badge_name: Type.Optional(Type.String()),
                            badge_slug: Type.Optional(Type.String()),
                            badge_title: Type.Optional(Type.Boolean()),
                            username: Type.Optional(Type.String()),
                          }),
                        ),
                      }),
                    ),
                  ),
                  total_rows_notifications: Type.Optional(Type.Integer()),
                  seen_notification_id: Type.Optional(Type.Integer()),
                  load_more_notifications: Type.Optional(Type.String()),
                }),
              ),
            ),
          },
        },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
