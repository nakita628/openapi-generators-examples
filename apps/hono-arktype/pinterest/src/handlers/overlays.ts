import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { OverlayCreateSchema, OverlayUpdateSchema } from '../components'

export const overlaysHandler = new Hono()
  .get(
    '/overlays',
    sValidator(
      'query',
      type({
        'bookmark?': 'string',
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/overlays', sValidator('json', OverlayCreateSchema), (c) => { throw new Error('Not implemented') })
  .get('/overlays/:id', sValidator('param', type({ id: type('string').and(/^\d+$/) })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/overlays/:id',
    sValidator('param', type({ id: type('string').and(/^\d+$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/overlays/:id',
    sValidator('param', type({ id: type('string').and(/^\d+$/) })),
    sValidator('json', OverlayUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
