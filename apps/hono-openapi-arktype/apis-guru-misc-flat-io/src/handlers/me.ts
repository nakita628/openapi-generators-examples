import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'onlyId?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
