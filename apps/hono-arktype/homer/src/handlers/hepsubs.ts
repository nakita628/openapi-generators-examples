import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { HepsubSchemaSchema } from '../components'

export const hepsubsHandler = new Hono()
  .get(
    '/hepsubs',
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
        'filter[profile]?': 'string',
        'filter[hepid]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'filter[hep_alias]?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/hepsubs', sValidator('json', HepsubSchemaSchema), (c) => { throw new Error('Not implemented') })
  .get('/hepsubs/:hepsubId', sValidator('param', type({ hepsubId: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/hepsubs/:hepsubId',
    sValidator('param', type({ hepsubId: 'string' })),
    sValidator('json', HepsubSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/hepsubs/:hepsubId', sValidator('param', type({ hepsubId: 'string' })), (c) => { throw new Error('Not implemented') })
