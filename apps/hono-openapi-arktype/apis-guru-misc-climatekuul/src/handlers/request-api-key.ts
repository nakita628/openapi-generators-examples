import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'

export const requestApiKeyHandler = new Hono().post(
  '/requestApiKey',
  describeRoute({
    deprecated: false,
    operationId: 'requestApiKey',
    responses: { '200': { description: '', headers: {} } },
    servers: [{ url: 'http://api.climatekuul.com:8000/footprint', variables: {} }],
    summary: 'requestApiKey',
    tags: ['Request Api Key'],
  }),
  validator(
    'form',
    type({
      apiKey_l1: type('string').describe('Api Key for client'),
      apiKey_l2: type('string').describe('Integration Partner Api Key'),
      email: type('string').describe('User email'),
      password: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('User password'),
      userFirstName: type('string').describe('User first name'),
      userLastName: type('string').describe('User last name'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
