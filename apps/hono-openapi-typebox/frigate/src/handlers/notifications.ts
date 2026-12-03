import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { HTTPValidationErrorSchema } from '../components'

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
  .get(
    '/notifications/pubkey',
    describeRoute({
      tags: ['Notifications'],
      summary: 'Get VAPID public key',
      description:
        '**Access:** Any authenticated user.\n\nGets the VAPID public key for the notifications.\n    Returns the public key or an error if notifications are not enabled.',
      operationId: 'get_vapid_pub_key_notifications_pubkey_get',
      responses: {
        '200': {
          description: 'Successful Response',
          content: { 'application/json': { schema: {} } },
        },
      },
      security: [{ frigateUserAuth: [] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/notifications/register',
    describeRoute({
      tags: ['Notifications'],
      summary: 'Register notifications',
      description:
        '**Access:** Any authenticated user.\n\nRegisters a notifications subscription.\n    Returns a success message or an error if the subscription is not provided.',
      operationId: 'register_notifications_notifications_register_post',
      responses: {
        '200': {
          description: 'Successful Response',
          content: { 'application/json': { schema: {} } },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
      security: [{ frigateUserAuth: [] }],
    }),
    validator('json', toStandardSchemaV1(Type.Any())),
    (c) => { throw new Error('Not implemented') },
  )
