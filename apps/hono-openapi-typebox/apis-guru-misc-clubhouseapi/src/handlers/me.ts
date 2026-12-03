import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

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
  validator('json', toStandardSchemaV1(Type.Object({}))),
  (c) => { throw new Error('Not implemented') },
)
