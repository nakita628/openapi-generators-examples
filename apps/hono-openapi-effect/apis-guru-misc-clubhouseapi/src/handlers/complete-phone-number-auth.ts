import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const completePhoneNumberAuthHandler = new Hono().post(
  '/complete_phone_number_auth',
  describeRoute({
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              success: {
                value: {
                  access_token: '<jwt>',
                  auth_token: '<auth_token>',
                  is_onboarding: true,
                  is_verified: true,
                  is_waitlisted: true,
                  refresh_token: '<jwt>',
                  success: true,
                  user_profile: { name: null, photo_url: null, user_id: 1234, username: null },
                },
              },
            },
          },
        },
        description: 'success',
      },
    },
    summary: 'Call phone number auth.',
  }),
  validator('json', Schema.toStandardSchemaV1(Schema.Struct({}))),
  (c) => { throw new Error('Not implemented') },
)
