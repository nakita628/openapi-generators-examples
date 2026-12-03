import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ErrorSchema, NotificationSubscriptionSchema, OperationStatusSchema } from '../components'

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

export const notificationsHandler = new Hono()
  .post(
    '/notifications/subscribe',
    describeRoute({
      description: 'Subscribe to push notifications to receive project and platform notifications.',
      operationId: 'subscribeNotification',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OperationStatusSchema)) },
          },
          description: 'Saved notification subscription information',
        },
        '400': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'MissingParameter | Failed to save subscription',
        },
        '404': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'UserNotFound',
        },
      },
      summary: 'Subscribe to push notifications',
      tags: ['User'],
    }),
    validator('json', toStandardSchemaV1(NotificationSubscriptionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/notifications/unsubscribe',
    describeRoute({
      operationId: 'unsubscribeNotification',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OperationStatusSchema)) },
          },
          description: 'Deleted notification subscription information',
        },
        '400': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'MissingParameter | Failed to delete subscription',
        },
        '404': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'UserNotFound',
        },
      },
      tags: ['User'],
    }),
    validator('json', toStandardSchemaV1(NotificationSubscriptionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
