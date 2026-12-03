import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { NotificationSettingsSchema, ErrorResponseResponse } from '../components'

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
              schema: resolver(Schema.toStandardSchemaV1(NotificationSettingsSchema)),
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
              schema: resolver(Schema.toStandardSchemaV1(NotificationSettingsSchema)),
            },
          },
        },
        default: ErrorResponseResponse,
      },
      security: [{}, { JWT: [] }],
    }),
    validator('json', Schema.toStandardSchemaV1(NotificationSettingsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
