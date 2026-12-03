import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { MappingSchemaSchema } from '../components'

export const mappingsHandler = new Hono()
  .get(
    '/mappings',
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
  .post('/mappings', sValidator('json', MappingSchemaSchema), (c) => { throw new Error('Not implemented') })
  .get('/mappings/:mappingId', sValidator('param', type({ mappingId: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/mappings/:mappingId',
    sValidator('param', type({ mappingId: 'string' })),
    sValidator('json', MappingSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/mappings/:mappingId', sValidator('param', type({ mappingId: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/mappings/fields',
    sValidator(
      'query',
      type({
        hepid: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        profile: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
