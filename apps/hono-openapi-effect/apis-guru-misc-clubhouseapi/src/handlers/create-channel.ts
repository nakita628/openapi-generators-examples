import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const createChannelHandler = new Hono().post(
  '/create_channel',
  describeRoute({
    responses: {
      '400': {
        content: {
          'application/json': {
            examples: {
              waitlisted: {
                value: {
                  error_message:
                    'Your account is waitlisted. Please contact us if this is in error.',
                  success: false,
                },
              },
            },
          },
        },
        description: 'waitlisted',
      },
    },
    summary: 'creates a channel',
  }),
  validator('json', Schema.toStandardSchemaV1(Schema.Struct({}))),
  (c) => { throw new Error('Not implemented') },
)
