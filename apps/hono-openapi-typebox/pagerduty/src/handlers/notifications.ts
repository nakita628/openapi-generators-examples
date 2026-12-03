import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  NotificationSchema,
  PaginationSchema,
  ArgumentErrorResponse,
  ForbiddenResponse,
  TooManyRequestsResponse,
  UnauthorizedResponse,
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

export const notificationsHandler = new Hono().get(
  '/notifications',
  describeRoute({
    tags: ['Notifications'],
    operationId: 'listNotifications',
    description:
      'List notifications for a given time range, optionally filtered by type (sms_notification, email_notification, phone_notification, or push_notification).\n\nA Notification is created when an Incident is triggered or escalated.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#notifications)\n\nScoped OAuth requires: `users:notifications.read`\n',
    summary: 'List notifications',
    responses: {
      '200': {
        description: 'A paginated array of notifications.',
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Intersect([
                  PaginationSchema,
                  Type.Object({ notifications: Type.Array(NotificationSchema) }),
                ]),
              ),
            ),
            examples: {
              response: {
                summary: 'Response Example',
                value: {
                  notifications: [
                    {
                      id: 'PWL7QXS',
                      type: 'phone_notification',
                      started_at: '2013-03-06T15:28:51-05:00',
                      address: '+15555551234',
                      user: {
                        id: 'PT23IWX',
                        type: 'user_reference',
                        summary: 'Tim Wright',
                        self: 'https://api.pagerduty.com/users/PT23IWX',
                        html_url: 'https://subdomain.pagerduty.com/users/PT23IWX',
                      },
                    },
                    {
                      id: 'PKN7NBH',
                      type: 'push_notification',
                      started_at: '2013-03-06T15:28:51-05:00',
                      user: {
                        id: 'PT23IWX',
                        type: 'user_reference',
                        summary: 'Tim Wright',
                        self: 'https://api.pagerduty.com/users/PT23IWX',
                        html_url: 'https://subdomain.pagerduty.com/users/PT23IWX',
                      },
                    },
                  ],
                  limit: 100,
                  offset: 0,
                  more: false,
                  total: null,
                },
              },
            },
          },
        },
      },
      '400': ArgumentErrorResponse,
      '401': UnauthorizedResponse,
      '403': ForbiddenResponse,
      '429': TooManyRequestsResponse,
    },
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        total: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        time_zone: Type.Optional(Type.String()),
        since: Type.String({ format: 'date-time' }),
        until: Type.String({ format: 'date-time' }),
        filter: Type.Optional(
          Type.Union([
            Type.Literal('sms_notification'),
            Type.Literal('email_notification'),
            Type.Literal('phone_notification'),
            Type.Literal('push_notification'),
          ]),
        ),
        'include[]': Type.Optional(Type.Literal('users')),
      }),
    ),
  ),
  validator(
    'header',
    toStandardSchemaV1(
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/vnd.pagerduty+json;version=2' })),
        'content-type': Type.Optional(
          Type.Literal('application/json', { default: 'application/json' }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
