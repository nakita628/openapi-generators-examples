import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { FDXNotificationSchema, PlaidErrorSchema } from '../components'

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

export const fdxHandler = new Hono().post(
  '/fdx/notifications',
  describeRoute({
    description: 'A generic webhook receiver endpoint for FDX Event Notifications',
    externalDocs: { url: '/api/fdx/notifications/#post' },
    operationId: 'fdxNotifications',
    responses: {
      '200': { description: 'OK' },
      default: {
        content: { 'application/json': { schema: resolver(toStandardSchemaV1(PlaidErrorSchema)) } },
        description: 'Error response.',
      },
    },
    summary: 'Webhook receiver for fdx notifications',
    tags: ['plaid'],
  }),
  validator('json', toStandardSchemaV1(FDXNotificationSchema)),
  (c) => { throw new Error('Not implemented') },
)
