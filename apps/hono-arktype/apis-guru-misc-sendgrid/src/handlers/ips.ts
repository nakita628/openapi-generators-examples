import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const ipsHandler = new Hono()
  .get(
    '/ips',
    sValidator(
      'query',
      type({
        'ip?': 'string',
        'exclude_whitelabels?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'subuser?': 'string',
        'sort_by_direction?': "'desc' | 'asc'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ips',
    sValidator(
      'json',
      type({
        count: type('number.integer').describe('The amount of IPs to add to the account.'),
        'subusers?': type('string[]').describe('Array of usernames to be assigned a send IP.'),
        'warmup?': type('boolean').describe('Whether or not to warmup the IPs being added.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/ips/assigned', (c) => { throw new Error('Not implemented') })
  .get('/ips/pools', (c) => { throw new Error('Not implemented') })
  .post(
    '/ips/pools',
    sValidator(
      'json',
      type({
        name: type('string')
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('The name of your new IP pool.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/ips/pools/:pool_name', sValidator('param', type({ pool_name: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/ips/pools/:pool_name',
    sValidator('param', type({ pool_name: 'string' })),
    sValidator(
      'json',
      type({
        'name?': type('string')
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('The new name for your IP pool.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/ips/pools/:pool_name', sValidator('param', type({ pool_name: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/ips/pools/:pool_name/ips',
    sValidator('param', type({ pool_name: 'string' })),
    sValidator(
      'json',
      type({
        'ip?': type('string').describe('The IP address that you want to add to the named pool.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ips/pools/:pool_name/ips/:ip',
    sValidator('param', type({ pool_name: 'string', ip: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/ips/remaining', (c) => { throw new Error('Not implemented') })
  .get('/ips/warmup', (c) => { throw new Error('Not implemented') })
  .post(
    '/ips/warmup',
    sValidator(
      'json',
      type({ 'ip?': type('string').describe('The IP address that you want to begin warming up.') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/ips/warmup/:ip_address', sValidator('param', type({ ip_address: 'string' })), (c) => { throw new Error('Not implemented') })
  .delete('/ips/warmup/:ip_address', sValidator('param', type({ ip_address: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/ips/:ip_address', sValidator('param', type({ ip_address: 'string' })), (c) => { throw new Error('Not implemented') })
