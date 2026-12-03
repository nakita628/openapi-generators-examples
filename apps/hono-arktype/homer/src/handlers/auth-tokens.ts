import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { AuthTokenCreateSchema, AuthTokenUpdateSchema } from '../components'

export const authTokensHandler = new Hono()
  .get(
    '/auth-tokens',
    sValidator(
      'query',
      type({
        'page[limit]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'page[cursor]?': 'string',
        'sort?': 'string',
        'filter[name]?': 'string',
        'filter[active]?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/auth-tokens', sValidator('json', AuthTokenCreateSchema), (c) => { throw new Error('Not implemented') })
  .get('/auth-tokens/:tokenId', sValidator('param', type({ tokenId: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/auth-tokens/:tokenId',
    sValidator('param', type({ tokenId: 'string' })),
    sValidator('json', AuthTokenUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/auth-tokens/:tokenId', sValidator('param', type({ tokenId: 'string' })), (c) => { throw new Error('Not implemented') })
