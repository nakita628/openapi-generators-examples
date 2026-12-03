import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { HepScriptUpsertSchema } from '../components'

export const scriptsHandler = new Hono()
  .get(
    '/scripts',
    sValidator(
      'query',
      type({
        'page[limit]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'filter[profile]?': 'string',
        'filter[type]?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/scripts', sValidator('json', HepScriptUpsertSchema), (c) => { throw new Error('Not implemented') })
  .get('/scripts/:scriptId', sValidator('param', type({ scriptId: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/scripts/:scriptId',
    sValidator('param', type({ scriptId: 'string' })),
    sValidator('json', HepScriptUpsertSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/scripts/:scriptId', sValidator('param', type({ scriptId: 'string' })), (c) => { throw new Error('Not implemented') })
