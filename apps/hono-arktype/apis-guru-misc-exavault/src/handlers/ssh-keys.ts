import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const sshKeysHandler = new Hono()
  .get(
    '/ssh-keys',
    sValidator(
      'query',
      type({
        'userId?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'ev-api-key': 'string', 'ev-access-token': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ssh-keys',
    sValidator('header', type({ 'ev-api-key': 'string', 'ev-access-token': 'string' })),
    sValidator(
      'json',
      type({
        publicKey: type('string').describe(
          'Public Key to provide ExaVault. You can provide the Public Key as formatted from the ssh-keygen command or a standard rfc-4716 format. ',
        ),
        userId: type('number.integer').describe('ID of the user to assign the new key to. '),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ssh-keys/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ 'ev-api-key': 'string', 'ev-access-token': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ssh-keys/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ 'ev-api-key': 'string', 'ev-access-token': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
