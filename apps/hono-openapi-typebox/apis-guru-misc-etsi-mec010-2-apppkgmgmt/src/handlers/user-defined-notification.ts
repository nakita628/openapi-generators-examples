import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  AppPkgNotificationSchema,
  _204Response,
  _401Response,
  _403Response,
  _404Response,
  _429Response,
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

export const userDefinedNotificationHandler = new Hono().post(
  '/user_defined_notification',
  describeRoute({
    description: 'Registers a notification endpoint to notify application package operations',
    operationId: 'app_pkg_notificationPOST',
    responses: {
      '204': _204Response,
      '401': _401Response,
      '403': _403Response,
      '404': _404Response,
      '429': _429Response,
    },
    summary: 'Registers a notification endpoint to notify application package operations',
    tags: ['app-pkgm-notifications'],
  }),
  validator('json', toStandardSchemaV1(AppPkgNotificationSchema)),
  (c) => { throw new Error('Not implemented') },
)
