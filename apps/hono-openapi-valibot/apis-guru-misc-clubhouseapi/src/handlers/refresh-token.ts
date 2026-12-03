import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'

export const refreshTokenHandler = new Hono().post(
  '/refresh_token',
  describeRoute({
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              validToken: { value: { access: '<access_token>', refresh: '<refresh_token>' } },
            },
          },
        },
        description: 'returns new access and refresh token',
      },
      '401': {
        content: {
          'application/json': {
            examples: {
              invalidToken: {
                value: { code: 'token_not_valid', detail: 'Token is invalid or expired' },
              },
            },
          },
        },
        description: 'invalid refresh token',
      },
    },
    summary: 'gets an access_token from a refresh_token.',
  }),
  validator('json', v.object({})),
  (c) => { throw new Error('Not implemented') },
)
