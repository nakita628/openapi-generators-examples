import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { GroupConfigurationSchema, ReinitializeActionConfigurationSchema } from '../components'

export const hardwareHandler = new Hono()
  .post(
    '/hardware/actions/:deviceId/collect-now',
    sValidator(
      'param',
      type({
        deviceId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator('query', type({ monitorClass: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/hardware/actions/:deviceId/rediscover',
    sValidator(
      'param',
      type({
        deviceId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/hardware/actions/:deviceId/reinitialize',
    sValidator(
      'param',
      type({
        deviceId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator('json', ReinitializeActionConfigurationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/hardware/actions/:deviceId/remove',
    sValidator(
      'param',
      type({
        deviceId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator('query', type({ monitorClass: 'string', monitorSid: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/hardware/actions/:deviceId/reset-error-count',
    sValidator(
      'param',
      type({
        deviceId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator('query', type({ monitorClass: 'string', monitorSid: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/hardware/applications',
    sValidator(
      'query',
      type({
        'page?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'direction?': "'asc' | 'desc'",
        'sort?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/hardware/applications/:applicationId',
    sValidator('param', type({ applicationId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/hardware/device-monitors/:deviceId',
    sValidator(
      'param',
      type({
        deviceId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/hardware/devices',
    sValidator(
      'query',
      type({
        'page?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'direction?': "'asc' | 'desc'",
        'sort?': 'string',
        'groupId?': 'string',
        'applicationId?': 'string',
        'serviceId?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/hardware/devices-summary', (c) => { throw new Error('Not implemented') })
  .get(
    '/hardware/devices/:deviceId',
    sValidator(
      'param',
      type({
        deviceId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/hardware/devices/:deviceId/agent',
    sValidator(
      'param',
      type({
        deviceId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/hardware/devices/:deviceId/agent-devices',
    sValidator(
      'param',
      type({
        deviceId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/hardware/devices/:deviceId/parameter-history',
    sValidator(
      'param',
      type({
        deviceId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'query',
      type({
        parameterName: 'string',
        monitorType: 'string',
        'from?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'to?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'monitorSid?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/hardware/energy-usage/:deviceId',
    sValidator(
      'param',
      type({
        deviceId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'query',
      type({
        'rollPeriod?': "'ONE_DAY' | 'ONE_WEEK' | 'ONE_MONTH' | 'SIX_MONTHS' | 'ONE_YEAR'",
        'basis?': "'MONTHLY' | 'DAILY' | 'HOURLY'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/hardware/groups',
    sValidator(
      'query',
      type({
        'page?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'direction?': "'asc' | 'desc'",
        'sort?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/hardware/groups/:groupId', sValidator('param', type({ groupId: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/hardware/groups/:groupId',
    sValidator('param', type({ groupId: 'string' })),
    sValidator('json', GroupConfigurationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/hardware/heating-margin-devices',
    sValidator(
      'query',
      type({
        'covered?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'page?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'direction?': "'asc' | 'desc'",
        'sort?': 'string',
        'groupId?': 'string',
        'applicationId?': 'string',
        'serviceId?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/hardware/history',
    sValidator(
      'query',
      type({
        'groupId?': 'string',
        'applicationId?': 'string',
        'serviceId?': 'string',
        'from?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'to?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/hardware/search-devices',
    sValidator(
      'query',
      type({
        searchTerms: 'string',
        'groupId?': 'string',
        'applicationId?': 'string',
        'serviceId?': 'string',
        'page?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/hardware/services',
    sValidator(
      'query',
      type({
        'page?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'direction?': "'asc' | 'desc'",
        'sort?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/hardware/services/:serviceId',
    sValidator('param', type({ serviceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
