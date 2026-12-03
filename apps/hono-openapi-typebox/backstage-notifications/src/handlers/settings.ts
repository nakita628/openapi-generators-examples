import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { NotificationSettingsSchema, ErrorResponseResponse } from '../components'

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

export const settingsHandler = new Hono()
  .get(
    '/settings',
    describeRoute({
      operationId: 'GetSettings',
      description: "Get the current user's notification settings, merged with defaults.",
      responses: {
        '200': {
          description: 'Effective notification settings for the user.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(NotificationSettingsSchema)),
            },
          },
        },
        default: ErrorResponseResponse,
      },
      security: [{}, { JWT: [] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings',
    describeRoute({
      operationId: 'UpdateSettings',
      description: "Update the current user's notification settings.",
      responses: {
        '200': {
          description: 'Effective notification settings for the user.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(NotificationSettingsSchema)),
            },
          },
        },
        default: ErrorResponseResponse,
      },
      security: [{}, { JWT: [] }],
    }),
    validator('json', toStandardSchemaV1(NotificationSettingsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
