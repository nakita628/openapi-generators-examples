import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  NotificationPostRequestSchema,
  NotificationResponseSchema,
  PinterestLibErrorSchema,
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

export const notificationsHandler = new Hono().post(
  '/notifications',
  describeRoute({
    operationId: 'notification/post',
    summary: 'Receive notifications from external partners.',
    description:
      "Used by third-party partners to send notifications to Pinterest. These notifications could be specific for your use-case or generic notification that are accepted by Pinterests' systems. This API is gated and you need to request access to this feature.",
    responses: {
      '200': {
        description: 'The request has succeeded.',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(NotificationResponseSchema)) },
        },
      },
      '400': {
        description: 'The request could not be understood by the server due to unexpected data.',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(PinterestLibErrorSchema)) },
        },
      },
      default: {
        description: 'An unexpected error response.',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(PinterestLibErrorSchema)) },
        },
      },
    },
    security: [
      { pinterest_oauth2: ['user_accounts:read'] },
      { client_credentials: ['user_accounts:read'] },
    ],
    tags: ['notification'],
  }),
  validator('json', toStandardSchemaV1(NotificationPostRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
