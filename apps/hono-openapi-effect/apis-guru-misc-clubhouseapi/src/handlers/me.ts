import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const meHandler = new Hono().post(
  '/me',
  describeRoute({
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              examples: {
                value: {
                  access_token: '<jwt>',
                  actionable_notifications_count: 0,
                  auth_token: '<auth_token>',
                  blocked_ids: null,
                  email: null,
                  feature_flags: [''],
                  following_ids: null,
                  has_unread_notifications: false,
                  is_admin: false,
                  notifications_enabled: false,
                  num_invites: 0,
                  refresh_token: '<jwt>',
                  success: true,
                  user_profile: { name: null, photo_url: null, user_id: 1234, username: null },
                },
              },
            },
          },
        },
        description: 'the response',
      },
      '403': {
        content: {
          'application/json': {
            examples: {
              examples: { value: { detail: 'You do not have permission to perform this action.' } },
            },
          },
        },
        description: 'error response - happens if account is banned (is_blocked)',
      },
    },
    summary: 'gets user',
  }),
  validator('json', Schema.toStandardSchemaV1(Schema.Struct({}))),
  (c) => { throw new Error('Not implemented') },
)
