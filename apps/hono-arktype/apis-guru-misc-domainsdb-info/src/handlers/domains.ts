import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const domainsHandler = new Hono()
  .get(
    '/domains/search',
    sValidator(
      'query',
      type({
        'api_key?': 'string',
        'date?': 'string',
        'page?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'domain?': 'string',
        'zone?': 'string',
        'country?': 'string',
        'isDead?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'A?': 'string',
        'NS?': 'string',
        'CNAME?': 'string',
        'MX?': 'string',
        'TXT?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/domains/tld/:zone_id',
    sValidator('param', type({ zone_id: 'string' })),
    sValidator(
      'query',
      type({
        'api_key?': 'string',
        'date?': 'string',
        'page?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'domain?': 'string',
        'country?': 'string',
        'isDead?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'A?': 'string',
        'NS?': 'string',
        'CNAME?': 'string',
        'MX?': 'string',
        'TXT?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/domains/tld/:zone_id/download',
    sValidator('param', type({ zone_id: 'string' })),
    sValidator('query', type({ 'api_key?': 'string', 'date?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/domains/tld/:zone_id/search',
    sValidator('param', type({ zone_id: 'string' })),
    sValidator(
      'query',
      type({
        'api_key?': 'string',
        'date?': 'string',
        'page?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'domain?': 'string',
        'country?': 'string',
        'isDead?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'A?': 'string',
        'NS?': 'string',
        'CNAME?': 'string',
        'MX?': 'string',
        'TXT?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/domains/updates/added',
    sValidator(
      'query',
      type({
        'api_key?': 'string',
        'date?': 'string',
        'page?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/domains/updates/added/download',
    sValidator('query', type({ 'api_key?': 'string', 'date?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/domains/updates/deleted',
    sValidator(
      'query',
      type({
        'api_key?': 'string',
        'date?': 'string',
        'page?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/domains/updates/deleted/download',
    sValidator('query', type({ 'api_key?': 'string', 'date?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/domains/updates/list', sValidator('query', type({ 'api_key?': 'string' })), (c) => { throw new Error('Not implemented') })
