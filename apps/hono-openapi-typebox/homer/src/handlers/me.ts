import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  IdResponseSchema,
  UserProfileResponseSchema,
  UserSettingUpsertSchema,
  UserSettingListResponseSchema,
  MessageResponseSchema,
  BadRequestResponse,
  UnauthorizedResponse,
  NotFoundResponse,
  ServerErrorResponse,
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

export const meHandler = new Hono()
  .get(
    '/me',
    describeRoute({
      tags: ['Users'],
      summary: 'Current user profile',
      operationId: 'usersMe',
      responses: {
        '200': {
          description: 'Profile',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(UserProfileResponseSchema)) },
          },
        },
        '401': UnauthorizedResponse,
        '500': ServerErrorResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/me/settings',
    describeRoute({
      tags: ['Settings'],
      summary: 'All user settings',
      operationId: 'userSettingsList',
      responses: {
        '200': {
          description: 'Settings',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UserSettingListResponseSchema)),
            },
          },
        },
        '401': UnauthorizedResponse,
        '500': ServerErrorResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/me/settings/:category',
    describeRoute({
      tags: ['Settings'],
      summary: 'Create/update settings by category',
      operationId: 'userSettingsUpsert',
      responses: {
        '200': {
          description: 'Updated',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(IdResponseSchema)) },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ category: Type.String() }))),
    validator('json', toStandardSchemaV1(UserSettingUpsertSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/me/settings/:category',
    describeRoute({
      tags: ['Settings'],
      summary: 'Delete settings by category',
      operationId: 'userSettingsDelete',
      responses: {
        '204': { description: 'Deleted' },
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ category: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/me/dashboards/reset',
    describeRoute({
      tags: ['Dashboards'],
      summary: 'Reset user dashboards',
      operationId: 'dashboardsReset',
      responses: {
        '200': {
          description: 'Reset',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(MessageResponseSchema)) },
          },
        },
        '401': UnauthorizedResponse,
        '500': ServerErrorResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
