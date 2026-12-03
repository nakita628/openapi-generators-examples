import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  GoTrueSecuritySchema,
  ErrorSchemaSchema,
  RateLimitResponseResponse,
  BadRequestResponseResponse,
} from '../components'

export const recoverHandler = new Hono().post(
  '/recover',
  describeRoute({
    summary: 'Request password recovery.',
    description: 'Users that have forgotten their password can have it reset with this API.\n',
    tags: ['auth'],
    security: [{ APIKeyAuth: [] }],
    responses: {
      '200': {
        description:
          'A recovery email has been sent to the address. An empty JSON object is returned. To obfuscate whether such an email address already exists in the system this response is sent regardless whether the address exists or not.',
        content: { 'application/json': { schema: resolver(v.object({})) } },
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
    v.object({
      email: v.pipe(v.string(), v.email()),
      code_challenge: v.optional(v.string()),
      code_challenge_method: v.optional(v.picklist(['plain', 's256'])),
      gotrue_meta_security: v.optional(GoTrueSecuritySchema),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
