import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  BodyCreateSchema,
  FillTemplateRequestSchema,
  UpdateTemplateRequestSchema,
} from '../components'

export const templatesHandler = new Hono()
  .get(
    '/templates',
    sValidator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/templates', sValidator('form', BodyCreateSchema), (c) => { throw new Error('Not implemented') })
  .get('/templates/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/templates/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', UpdateTemplateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/templates/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/templates/:id/file', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/templates/:id/fill',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', FillTemplateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
