import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { UserSchema, AccountProviderSchema, CreateLinkedAccountSchema } from '../components'

export const usersHandler = new Hono()
  .get(
    '/users/me',
    describeRoute({
      operationId: 'getAuthenticatedUser',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(UserSchema) } },
          description: 'User details',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Get authenticated user',
      tags: ['users'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/account-providers',
    describeRoute({
      operationId: 'getAvailableAccountProviders',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type(AccountProviderSchema).array()) },
          },
          description: 'Available account providers',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Get available account providers',
      tags: ['users'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/linked-accounts',
    describeRoute({
      operationId: 'linkAccount',
      responses: { '204': { description: 'Account linked successfully' } },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Link account',
      tags: ['users'],
    }),
    validator('json', CreateLinkedAccountSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/linked-accounts/:provider/:providerUserId',
    describeRoute({
      operationId: 'unlinkAccount',
      responses: { '204': { description: 'Account unlinked successfully' } },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Unlink account',
      tags: ['users'],
    }),
    validator('param', type({ provider: 'string', providerUserId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/mfa/sms/enroll',
    describeRoute({
      operationId: 'enrollInSmsMfa',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type('string')) } },
          description: 'SMS MFA enrollment URL',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Enroll in SMS MFA',
      tags: ['users'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
