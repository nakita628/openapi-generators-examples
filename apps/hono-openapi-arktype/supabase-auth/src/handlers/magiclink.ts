import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  GoTrueSecuritySchema,
  ErrorSchemaSchema,
  RateLimitResponseResponse,
  BadRequestResponseResponse,
} from '../components'

export const magiclinkHandler = new Hono().post(
  '/magiclink',
  describeRoute({
    summary: 'Authenticate a user by sending them a magic link.',
    description:
      'A magic link is a special type of URL that includes a One-Time Password. When a user visits this link in a browser they are immediately authenticated.\n',
    tags: ['auth'],
    security: [{ APIKeyAuth: [] }],
    responses: {
      '200': {
        description:
          'A recovery email has been sent to the address. An empty JSON object is returned. To obfuscate whether such an email address already exists in the system this response is sent regardless whether the address exists or not.',
        content: { 'application/json': { schema: resolver(type({})) } },
      },
      '400': BadRequestResponseResponse,
      '422': {
        description: 'Returned when unable to validate the email address.',
        content: { 'application/json': { schema: resolver(ErrorSchemaSchema) } },
      },
      '429': RateLimitResponseResponse,
    },
  }),
  validator(
    'json',
    type({
      email: 'string.email',
      'data?': type({}),
      'gotrue_meta_security?': GoTrueSecuritySchema,
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
