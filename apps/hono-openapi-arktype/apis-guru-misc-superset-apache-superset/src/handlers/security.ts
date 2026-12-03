import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { _400Response, _401Response, _500Response } from '../components'

export const securityHandler = new Hono()
  .get(
    '/security/csrf_token/',
    describeRoute({
      description: 'Fetch the CSRF token',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type({ 'result?': 'string' })) } },
          description: 'Result contains the CSRF token',
        },
        '401': _401Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }],
      tags: ['Security'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/security/login',
    describeRoute({
      description: 'Authenticate and get a JWT access and refresh token',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(type({ 'access_token?': 'string', 'refresh_token?': 'string' })),
            },
          },
          description: 'Authentication Successful',
        },
        '400': _400Response,
        '401': _401Response,
        '500': _500Response,
      },
      tags: ['Security'],
    }),
    validator(
      'json',
      type({
        'password?': type('string').describe('The password for authentication'),
        'provider?': type("'db' | 'ldap'").describe('Choose an authentication provider'),
        'refresh?': type('boolean').describe('If true a refresh token is provided also'),
        'username?': type('string').describe('The username for authentication'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/security/refresh',
    describeRoute({
      description: 'Use the refresh token to get a new JWT access token',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({ 'access_token?': type('string').describe('A new refreshed access token') }),
              ),
            },
          },
          description: 'Refresh Successful',
        },
        '401': _401Response,
        '500': _500Response,
      },
      security: [{ jwt_refresh: [] }],
      tags: ['Security'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
