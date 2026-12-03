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

export const notificationsHandler = new Hono().put(
  '/notifications/mark-read.json',
  describeRoute({
    operationId: 'markNotificationsAsRead',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(Type.Object({ success: Type.Optional(Type.String()) })),
            ),
          },
        },
        description: 'notifications marked read',
      },
    },
    summary: 'Mark notifications as read',
    tags: ['Notifications'],
  }),
  validator(
    'json',
    toStandardSchemaV1(
      Type.Object({
        id: Type.Optional(
          Type.Integer({ description: '(optional) Leave off to mark all notifications as\nread' }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
