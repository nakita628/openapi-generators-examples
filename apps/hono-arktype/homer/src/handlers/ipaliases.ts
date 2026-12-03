import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { AliasStructSchema } from '../components'

export const ipaliasesHandler = new Hono()
  .get(
    '/ipaliases',
    sValidator(
      'query',
      type({
        'page[limit]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'filter[alias]?': 'string',
        'filter[ip]?': 'string',
        'filter[capture_id]?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/ipaliases', sValidator('json', AliasStructSchema), (c) => { throw new Error('Not implemented') })
  .put(
    '/ipaliases/:aliasId',
    sValidator('param', type({ aliasId: 'string' })),
    sValidator('json', AliasStructSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/ipaliases/:aliasId', sValidator('param', type({ aliasId: 'string' })), (c) => { throw new Error('Not implemented') })
