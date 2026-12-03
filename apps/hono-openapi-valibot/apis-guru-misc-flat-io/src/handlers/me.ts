import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { FlatErrorResponseSchema, UserDetailsSchema } from '../components'

export const meHandler = new Hono().get(
  '/me',
  describeRoute({
    description: 'Get details about the current authenticated User.\n',
    operationId: 'getAuthenticatedUser',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(UserDetailsSchema) } },
        description: 'Current user details',
      },
      default: {
        content: { 'application/json': { schema: resolver(FlatErrorResponseSchema) } },
        description: 'Error',
      },
    },
    security: [{ OAuth2: ['account.public_profile', 'account.education_profile'] }],
    summary: 'Get current user profile',
    tags: ['Account'],
  }),
  validator(
    'query',
    v.object({
      onlyId: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
