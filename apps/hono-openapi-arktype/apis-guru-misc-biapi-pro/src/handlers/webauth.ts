import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'

export const webauthHandler = new Hono().get(
  '/webauth',
  describeRoute({
    description:
      'The route encapsulate 2 functionalities: 1. Create or update a connection through oAuth2 session.<br><br>2. Execute a transfer through OAuth2 session.',
    responses: { '200': { description: 'standard HTTP response' } },
    summary: 'First step to establish an oAuth2 connection.',
    tags: ['Authentication', 'Transfer'],
  }),
  validator(
    'form',
    type({
      'client_id?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('Client Application ID'),
      'id_transfer?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('ID of the transfer'),
      'redirect_uri?': type('string').describe('Redirect URI'),
      'state?': type('string').describe('Optional state'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
