import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { UnauthorizedResponse, UnauthenticatedResponse, RateLimitedResponse } from '../components'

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

export const notificationsUpdateAllHandler = new Hono().post(
  '/notifications.update_all',
  describeRoute({
    tags: ['Notifications'],
    summary: 'Update all notifications',
    description:
      "Update all of the authenticated user's notifications at once, for example to mark them all as viewed or archived.",
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object({ success: Type.Optional(Type.Boolean({ examples: [true] })) }),
              ),
            ),
          },
        },
      },
      '401': UnauthenticatedResponse,
      '403': UnauthorizedResponse,
      '429': RateLimitedResponse,
    },
    operationId: 'notificationsUpdateAll',
  }),
  validator(
    'json',
    toStandardSchemaV1(
      Type.Object({
        viewedAt: Type.Optional(
          Type.Union([
            Type.String({
              format: 'date-time',
              description:
                'The date and time to mark notifications viewed, or `null` to mark them unviewed.',
            }),
            Type.Null(),
          ]),
        ),
        archivedAt: Type.Optional(
          Type.Union([
            Type.String({
              format: 'date-time',
              description:
                'The date and time to archive notifications, or `null` to unarchive them.',
            }),
            Type.Null(),
          ]),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
