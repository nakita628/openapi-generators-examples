import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { _400Response, _401Response, _500Response } from '../components'

export const securityHandler = new Hono()
  .get(
    '/security/csrf_token/',
    describeRoute({
      description: 'Fetch the CSRF token',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(v.partial(v.object({ result: v.string() }))) },
          },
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
              schema: resolver(
                v.partial(v.object({ access_token: v.string(), refresh_token: v.string() })),
              ),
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
      v.partial(
        v.object({
          password: v.pipe(
            v.string(),
            v.description('The password for authentication'),
            v.metadata({ examples: ['complex-password'] }),
          ),
          provider: v.pipe(
            v.picklist(['db', 'ldap']),
            v.description('Choose an authentication provider'),
            v.metadata({ examples: ['db'] }),
          ),
          refresh: v.pipe(
            v.boolean(),
            v.description('If true a refresh token is provided also'),
            v.metadata({ examples: [true] }),
          ),
          username: v.pipe(
            v.string(),
            v.description('The username for authentication'),
            v.metadata({ examples: ['admin'] }),
          ),
        }),
      ),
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
                v.partial(
                  v.object({
                    access_token: v.pipe(v.string(), v.description('A new refreshed access token')),
                  }),
                ),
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
