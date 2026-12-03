import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const reportHandler = new Hono()
  .get(
    '/report/performance/sku-rationalization/:planningLevelId',
    sValidator(
      'param',
      type({
        planningLevelId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator('header', type({ 'token?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/report/performance/:planningLevelId',
    sValidator('param', type({ planningLevelId: 'string' })),
    sValidator('header', type({ 'token?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/report/planning-level/organization',
    sValidator('header', type({ 'token?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/report/planning-level/user', sValidator('header', type({ 'token?': 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/report/user', sValidator('header', type({ 'token?': 'string' })), (c) => { throw new Error('Not implemented') })
