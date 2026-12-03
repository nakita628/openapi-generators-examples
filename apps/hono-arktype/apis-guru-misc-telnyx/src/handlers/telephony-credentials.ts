import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  TelephonyCredentialCreateRequestSchema,
  TelephonyCredentialUpdateRequestSchema,
} from '../components'

export const telephonyCredentialsHandler = new Hono()
  .get(
    '/telephony_credentials',
    sValidator(
      'query',
      type({
        'page[number]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'page[size]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
        'filter[tag]?': 'string',
        'filter[name]?': 'string',
        'filter[status]?': 'string',
        'filter[resource_id]?': 'string',
        'filter[sip_username]?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/telephony_credentials',
    sValidator('json', TelephonyCredentialCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/telephony_credentials/tags',
    sValidator(
      'query',
      type({
        'page[number]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'page[size]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/telephony_credentials/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .delete('/telephony_credentials/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/telephony_credentials/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', TelephonyCredentialUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/telephony_credentials/:id/actions/:action',
    sValidator('param', type({ id: 'string', action: "'activate' | 'deactivate'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/telephony_credentials/:id/token', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
