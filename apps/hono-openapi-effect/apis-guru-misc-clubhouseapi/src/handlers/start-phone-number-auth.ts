import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const startPhoneNumberAuthHandler = new Hono().post(
  '/start_phone_number_auth',
  describeRoute({
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              beingThrottled: {
                value: { is_blocked: false, number_of_attempts_remaining: 3, success: true },
              },
              failure: { value: { error_message: '', is_blocked: false, success: false } },
              phoneBlocked: { value: { is_blocked: true, success: true } },
              success: { value: { error_message: null, is_blocked: false, success: true } },
              throttled: {
                value: {
                  error_message:
                    'Our systems have detected high usage of this feature from your account. Please try again later.',
                  success: false,
                },
              },
            },
          },
        },
        description: 'success',
      },
    },
    summary: 'Starts phone number auth.',
  }),
  validator('json', Schema.toStandardSchemaV1(Schema.Struct({}))),
  (c) => { throw new Error('Not implemented') },
)
