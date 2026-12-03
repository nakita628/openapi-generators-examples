import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'

export const forgotUsernameHandler = new Hono().put(
  '/forgot-username',
  describeRoute({
    description: '',
    operationId: 'Forgot Username',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              response: {
                value: {
                  data: [],
                  http_code: 200,
                  response_code: 'SUCCESS',
                  response_msg: 'An email notification has been sent.',
                },
              },
            },
          },
        },
        description: 'OK',
        headers: {},
      },
    },
    summary: 'Forgot Username',
    tags: ['Forgot Account'],
  }),
  validator(
    'json',
    z
      .object({
        country: z
          .string()
          .meta({
            description:
              'Your country. Used to format phone number. This is required if phone_number is not in international-format.',
          })
          .exactOptional(),
        email: z
          .string()
          .meta({ description: 'Your email. This is required if phone_number is not present.' })
          .exactOptional(),
        phone_number: z
          .number()
          .meta({ description: 'Your phone number. This is required if email is not present.' })
          .exactOptional(),
      })
      .meta({ examples: [{ country: 'US', phone_number: '3108147982' }] }),
  ),
  (c) => { throw new Error('Not implemented') },
)
