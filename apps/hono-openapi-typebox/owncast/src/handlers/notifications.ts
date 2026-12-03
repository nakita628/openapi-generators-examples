import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { _400Response, _401Response } from '../components'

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
  '/notifications/register',
  describeRoute({
    summary: 'Register for notifications',
    operationId: 'RegisterForLiveNotifications',
    tags: ['Internal'],
    responses: {
      '200': { description: 'Successfully added notification channel' },
      '400': _400Response,
      '401': _401Response,
    },
  }),
  validator('query', toStandardSchemaV1(Type.Object({ accessToken: Type.String() }))),
  validator(
    'json',
    toStandardSchemaV1(
      Type.Object({
        channel: Type.Optional(Type.String({ description: 'Name of notification channel' })),
        destination: Type.Optional(
          Type.String({ description: 'Target of the notification in the channel' }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
