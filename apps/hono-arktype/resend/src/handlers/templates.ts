import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CreateTemplateRequestSchema, UpdateTemplateOptionsSchema } from '../components'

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
          .to('number.integer >= 1 & number.integer <= 100'),
        'after?': 'string',
        'before?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/templates', sValidator('json', CreateTemplateRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/templates/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .delete('/templates/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/templates/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', UpdateTemplateOptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/templates/:id/publish', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .post('/templates/:id/duplicate', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
