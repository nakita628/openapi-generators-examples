import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  PolicySchema,
  NotificationSchema,
  NotFoundResponse,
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

export const notificationsUpdateHandler = new Hono().post(
  '/notifications.update',
  describeRoute({
    tags: ['Notifications'],
    summary: 'Update a notification',
    description:
      'Update a single notification, for example to mark it as viewed or archived by setting the relevant timestamp.',
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object({
                  data: Type.Optional(NotificationSchema),
                  policies: Type.Optional(Type.Array(PolicySchema)),
                }),
              ),
            ),
          },
        },
      },
      '400': ValidationResponse,
      '401': UnauthenticatedResponse,
      '403': UnauthorizedResponse,
      '404': NotFoundResponse,
      '429': RateLimitedResponse,
    },
    operationId: 'notificationsUpdate',
  }),
  validator(
    'json',
    toStandardSchemaV1(
      Type.Object({
        id: Type.String({ format: 'uuid', description: 'Unique identifier for the notification.' }),
        viewedAt: Type.Optional(
          Type.Union([
            Type.String({
              format: 'date-time',
              description:
                'The date and time the notification was viewed, or `null` to mark it unviewed.',
            }),
            Type.Null(),
          ]),
        ),
        archivedAt: Type.Optional(
          Type.Union([
            Type.String({
              format: 'date-time',
              description:
                'The date and time the notification was archived, or `null` to unarchive it.',
            }),
            Type.Null(),
          ]),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
