import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const webauthHandler = new Hono().get(
  '/webauth',
  sValidator(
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
