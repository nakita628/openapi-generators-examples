import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { MonitorSchema } from '../components'

export const subusersHandler = new Hono()
  .get(
    '/subusers',
    sValidator(
      'query',
      type({
        'username?': 'string',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/subusers',
    sValidator(
      'json',
      type({
        email: type('string.email').describe('The email address of the subuser.'),
        ips: type('string.ip.v4[]').describe(
          'The IP addresses that should be assigned to this subuser.',
        ),
        password: type('string').describe(
          'The password this subuser will use when logging into SendGrid.',
        ),
        username: type('string').describe('The username for this subuser.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/subusers/reputations', sValidator('query', type({ 'usernames?': 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/subusers/stats',
    sValidator(
      'query',
      type({
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'aggregated_by?': "'day' | 'week' | 'month'",
        subusers: 'string',
        start_date: 'string',
        'end_date?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subusers/stats/monthly',
    sValidator(
      'query',
      type({
        date: 'string',
        'subuser?': 'string',
        'sort_by_metric?':
          "'blocks' | 'bounces' | 'clicks' | 'delivered' | 'opens' | 'requests' | 'unique_clicks' | 'unique_opens' | 'unsubscribes'",
        'sort_by_direction?': "'desc' | 'asc'",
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subusers/stats/sums',
    sValidator(
      'query',
      type({
        'sort_by_direction?': "'desc' | 'asc'",
        start_date: 'string',
        'end_date?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'aggregated_by?': 'string',
        'sort_by_metric?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/subusers/:subuser_name',
    sValidator('param', type({ subuser_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/subusers/:subuser_name',
    sValidator('param', type({ subuser_name: 'string' })),
    sValidator(
      'json',
      type({
        'disabled?': type('boolean').describe(
          'Whether or not this subuser is disabled. True means disabled, False means enabled.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/subusers/:subuser_name/ips',
    sValidator('param', type({ subuser_name: 'string' })),
    sValidator(
      'json',
      type('string.ip.v4[]').describe('The IP addresses you would like to assign to the subuser.'),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subusers/:subuser_name/monitor',
    sValidator('param', type({ subuser_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/subusers/:subuser_name/monitor',
    sValidator('param', type({ subuser_name: 'string' })),
    sValidator('json', MonitorSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/subusers/:subuser_name/monitor',
    sValidator('param', type({ subuser_name: 'string' })),
    sValidator('json', MonitorSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/subusers/:subuser_name/monitor',
    sValidator('param', type({ subuser_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subusers/:subuser_name/stats/monthly',
    sValidator('param', type({ subuser_name: 'string' })),
    sValidator(
      'query',
      type({
        date: 'string',
        'sort_by_metric?': 'string',
        'sort_by_direction?': "'desc' | 'asc'",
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
    (c) => { throw new Error('Not implemented') },
  )
