import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CreateApiKeySchema, PatchApiKeySchema } from '../components'

export const keysHandler = new Hono()
  .get(
    '/keys',
    sValidator(
      'query',
      type({
        offset: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        limit: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/keys', sValidator('json', CreateApiKeySchema), (c) => { throw new Error('Not implemented') })
  .get('/keys/:uidOrKey', sValidator('param', type({ uidOrKey: 'string' })), (c) => { throw new Error('Not implemented') })
  .delete('/keys/:uidOrKey', sValidator('param', type({ uidOrKey: 'string' })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/keys/:uidOrKey',
    sValidator('param', type({ uidOrKey: 'string' })),
    sValidator('json', PatchApiKeySchema),
    (c) => { throw new Error('Not implemented') },
  )
