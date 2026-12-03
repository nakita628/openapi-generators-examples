import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const ownershipHandler = new Hono()
  .get(
    '/ownership',
    sValidator(
      'query',
      type({
        'query?': 'string',
        'sort?': 'string',
        'pageNumber?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ownership/install',
    sValidator(
      'query',
      type({
        appId: 'string',
        userId: 'string',
        'modelId?': 'string',
        'model?': 'string',
        'customData?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ownership/uninstall/:ownershipId',
    sValidator('param', type({ ownershipId: 'string' })),
    sValidator(
      'query',
      type({
        userId: 'string',
        'cancelOwnership?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'customData?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/ownership/:ownershipId', sValidator('param', type({ ownershipId: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/ownership/:ownershipId',
    sValidator('param', type({ ownershipId: 'string' })),
    sValidator(
      'query',
      type({
        'customData?': 'string',
        'expires?': type('string')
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
  .patch(
    '/ownership/:ownershipId',
    sValidator('param', type({ ownershipId: 'string' })),
    sValidator(
      'query',
      type({
        'customData?': 'string',
        'expires?': type('string')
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
