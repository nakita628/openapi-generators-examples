import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UserProfileResponseSchema)),
            },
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
              schema: resolver(Schema.toStandardSchemaV1(UserSettingListResponseSchema)),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(IdResponseSchema)) },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ category: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(UserSettingUpsertSchema)),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ category: Schema.String }))),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(MessageResponseSchema)),
            },
          },
        },
        '401': UnauthorizedResponse,
        '500': ServerErrorResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
