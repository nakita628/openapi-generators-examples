import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ErrorSchema } from '../components'

export const oauthHandler = new Hono()
  .get(
    '/oauth/authorize',
    describeRoute({
      description:
        'Displays an authorization form to the user. If approved, it will create and return an authorization code, then redirect to the desired redirect_uri, or show the authorization code if urn:ietf:wg:oauth:2.0:oob was requested. The authorization code can be used while requesting a token to obtain access to user-level methods.',
      responses: {
        '200': {
          description: 'The authorization code will be returned as a query parameter named code.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description:
            'If the authorization code is incorrect or has been used already, the request will fail.',
        },
      },
      tags: ['oauth'],
    }),
    validator(
      'query',
      z.object({
        response_type: z.string(),
        client_id: z.string(),
        redirect_uri: z.string(),
        scope: z.string().exactOptional(),
        force_login: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth/revoke',
    describeRoute({
      description: 'Revoke an access token to make it no longer valid for use.',
      responses: {
        '200': {
          description:
            'If you own the provided token, the API call will provide an empty response. This operation is idempotent, so calling this API multiple times will still return OK.',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description:
            'If you provide a token you do not own, or no token at all, the API call will return a 403 error.',
        },
      },
      tags: ['oauth'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth/token',
    describeRoute({
      description: 'Returns an access token, to be used during API calls that are not public.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  access_token: z
                    .string()
                    .meta({ examples: ['ZA-Yj3aBD8U8Cm7lKUp-lm9O9BmDgdhHzDeqsY8tlL0'] })
                    .exactOptional(),
                  created_at: z
                    .int()
                    .meta({ description: 'UNIX timestamp', examples: [1573979017] })
                    .exactOptional(),
                  scope: z
                    .string()
                    .meta({ examples: ['read write follow push'] })
                    .exactOptional(),
                  token_type: z
                    .string()
                    .meta({ examples: ['Bearer'] })
                    .exactOptional(),
                }),
              ),
            },
          },
          description:
            'Store this access_token for later use with auth-required methods. The token should be passed as an HTTP Authorization header when making API calls, with the value Bearer access_token',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description:
            'If you try to request a scope that was not included when registering the app, the request will fail.',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description:
            'If client_id and client_secret do not match or are invalid, the request will fail.',
        },
      },
      tags: ['oauth'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
