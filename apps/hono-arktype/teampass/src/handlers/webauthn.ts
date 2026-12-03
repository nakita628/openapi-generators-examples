import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { WebauthnCreateBodySchema, WebauthnAssertBodySchema } from '../components'

export const webauthnHandler = new Hono()
  .post('/webauthn/create', sValidator('json', WebauthnCreateBodySchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/webauthn/list',
    sValidator(
      'query',
      type({
        'rp_id?': 'string',
        'item_id?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/webauthn/assert', sValidator('json', WebauthnAssertBodySchema), (c) => { throw new Error('Not implemented') })
  .delete(
    '/webauthn/delete',
    sValidator(
      'query',
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
