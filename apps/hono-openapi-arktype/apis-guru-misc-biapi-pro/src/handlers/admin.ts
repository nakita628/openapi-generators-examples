import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const adminHandler = new Hono().post(
  '/admin/jwt',
  describeRoute({
    description:
      'This endpoint generates a new jwt manage token. It requires an admin manage token to be used<br><br>',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(type({ jwt_token: 'unknown', payload: 'unknown' })),
          },
          jwt_token: {
            examples: {
              response: {
                value:
                  'eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCJ9.eyJpYXQiOjE1Mzg1OTUwODYsInR5cGUiOiJtYW5hZ2VfdG9rZW4iLCJhdWQiOiJsb2NhbGhvc3Q6MzE1OCIsImV4cCI6MTUzODU5NTE0Niwic2NvcGUiOiJjb25maWcifQ.Z-ygtorGB3yitd2MNias9r3dPojPh4yxFKO5uVM0NhEty5UhnwkqSZA29JKZKmTc7mUSDc30THFIL-VkHBOu2gfxv3fjrZ9R35jo29H_TEYpxiOxxl0m5jLxDn4KEoWpDCiuwkoEdklVJCOMFGC_Sp3uZ89C82OZ_-7CDExnA99FPKbJpVVHaIQdlmOAATHG-KvRJKJu7j2wIUSpIZ3flIqav9dBtaHbjaI-K0WTSC-a13gdzHJKhHmReKWNL8cOMIziPrUx4zv57_DSLWSI2e2FJ_SKbiEAgHcfEmnwktPwTeAdJhgUq5UVH1EP71NkpTQQL4SzHi3tlKmsG3SCbg',
              },
            },
          },
          payload: {
            examples: {
              response: {
                value: {
                  aud: 'localhost:3158',
                  exp: 1538595146,
                  iat: 1538595086,
                  scope: 'config',
                  type: 'manage_token',
                },
              },
            },
          },
        },
        description: '',
      },
    },
    summary: 'Generate a jwt manage token',
    tags: ['Authentication'],
  }),
  validator(
    'form',
    type({
      'duration?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(
          "number of minute before the token expiration (0 for token that won't expire unless the client application is deleted) (default: 1)",
        ),
      'scope?': type('string').describe('scope requested for the token (default: config)'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
