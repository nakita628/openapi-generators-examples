import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ChangelogSchema } from '../components'

export const changelogsHandler = new Hono()
  .get(
    '/changelogs',
    sValidator(
      'query',
      type({
        'perPage?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/changelogs', sValidator('json', ChangelogSchema), (c) => { throw new Error('Not implemented') })
  .get('/changelogs/:slug', sValidator('param', type({ slug: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/changelogs/:slug',
    sValidator('param', type({ slug: 'string' })),
    sValidator('json', ChangelogSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/changelogs/:slug', sValidator('param', type({ slug: 'string' })), (c) => { throw new Error('Not implemented') })
