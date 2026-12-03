import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { LabelSchema, IdSchema } from '../components'

export const labelsHandler = new Hono()
  .get(
    '/labels/',
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'length?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'ordering?': 'string',
        'search?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/labels/', sValidator('json', LabelSchema), (c) => { throw new Error('Not implemented') })
  .get('/labels/:id/', sValidator('param', type({ id: IdSchema })), (c) => { throw new Error('Not implemented') })
  .put(
    '/labels/:id/',
    sValidator('param', type({ id: IdSchema })),
    sValidator('json', LabelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/labels/:id/', sValidator('param', type({ id: IdSchema })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/labels/:id/',
    sValidator('param', type({ id: IdSchema })),
    sValidator('json', LabelSchema),
    (c) => { throw new Error('Not implemented') },
  )
