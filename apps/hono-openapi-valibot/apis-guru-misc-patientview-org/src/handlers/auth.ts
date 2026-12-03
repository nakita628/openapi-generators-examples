import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { CredentialsSchema, UserSchema, UserTokenSchema } from '../components'

export const authHandler = new Hono()
  .post(
    '/auth/login',
    describeRoute({
      deprecated: false,
      description:
        'Authenticate using username and password, returns token, which must be added to X-Auth-Token in header of all future requests',
      operationId: 'logIn',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(UserTokenSchema) } },
          description: 'Description was not specified',
        },
        '201': { description: 'Created' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Log In',
      tags: ['auth-controller'],
    }),
    validator('json', CredentialsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/auth/logout/:token',
    describeRoute({
      deprecated: false,
      description: 'Log Out',
      operationId: 'logOut',
      responses: {
        '200': { description: 'Description was not specified' },
        '204': { description: 'No Content' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      summary: 'Log Out',
      tags: ['auth-controller'],
    }),
    validator('param', v.object({ token: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/auth/:token/basicuserinformation',
    describeRoute({
      deprecated: false,
      description:
        'Once logged in and have a token, get basic user information including group role membership',
      operationId: 'getBasicUserInformation',
      responses: {
        '200': { content: { '*/*': { schema: resolver(UserSchema) } }, description: 'OK' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Get Basic User Information',
      tags: ['auth-controller'],
    }),
    validator('param', v.object({ token: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
