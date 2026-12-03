import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const accessSettingsHandler = new Hono()
  .get(
    '/access_settings/activity',
    sValidator(
      'query',
      type({
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'on-behalf-of?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/access_settings/whitelist',
    sValidator('header', type({ 'on-behalf-of?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/access_settings/whitelist',
    sValidator('header', type({ 'on-behalf-of?': 'string' })),
    sValidator(
      'json',
      type({
        ips: type(type({ ip: type('string').describe('An IP address that you want to allow.') }))
          .array()
          .describe('An array containing the IP(s) you want to allow.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/access_settings/whitelist',
    sValidator('header', type({ 'on-behalf-of?': 'string' })),
    sValidator(
      'json',
      type({
        'ids?': type('number.integer[]').describe(
          'An array of the IDs of the IP address that you want to remove from your allow list.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/access_settings/whitelist/:rule_id',
    sValidator('param', type({ rule_id: 'string' })),
    sValidator('header', type({ 'on-behalf-of?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/access_settings/whitelist/:rule_id',
    sValidator('param', type({ rule_id: 'string' })),
    sValidator('header', type({ 'on-behalf-of?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
