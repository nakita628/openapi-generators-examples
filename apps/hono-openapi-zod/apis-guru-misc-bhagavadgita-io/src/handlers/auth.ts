import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'

export const authHandler = new Hono().post(
  '/auth/oauth/token',
  describeRoute({
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              response: {
                value:
                  '{\n  access_token: "cN31b7gClnImuQg8OeMGsUWYGsA0we"\n  token_type: "Bearer"\n  scope: "email"\n}',
              },
            },
          },
        },
        description: 'Success: Everything worked as expected.',
      },
      '400': {
        description: 'Bad Request: The request was unacceptable due to wrong parameter(s).',
      },
      '401': { description: 'Unauthorized: Invalid access_token used.' },
      '402': { description: 'Request Failed.' },
      '500': { description: 'Server Error: Something went wrong on our end.' },
    },
    summary: 'Send client credentials and get an access token.',
    tags: ['auth'],
  }),
  validator(
    'form',
    z.object({
      client_id: z.string().meta({ description: "Your app's client_id. Get from API dashboard." }),
      client_secret: z
        .string()
        .meta({ description: "Your app's client_secret. Get from API dashboard." }),
      grant_type: z.string().default('client_credentials').meta({ description: 'Grant Type.' }),
      scope: z
        .string()
        .default('verse chapter')
        .meta({ description: 'The resources that you would like to access.' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
