import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { FeedIdSchema } from '../components'

export const feedsHandler = new Hono()
  .get('/feeds', (c) => { throw new Error('Not implemented') })
  .post(
    '/feeds',
    sValidator(
      'json',
      type({
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        url: type('string.url').narrow(
          (data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'),
        ),
        enabled: 'boolean',
        'importTags?': 'boolean',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/feeds/:feedId', sValidator('param', type({ feedId: FeedIdSchema })), (c) => { throw new Error('Not implemented') })
  .delete('/feeds/:feedId', sValidator('param', type({ feedId: FeedIdSchema })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/feeds/:feedId',
    sValidator('param', type({ feedId: FeedIdSchema })),
    sValidator(
      'json',
      type({
        'name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'url?': type('string.url').narrow(
          (data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'),
        ),
        'enabled?': 'boolean',
        'importTags?': 'boolean',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/feeds/:feedId/fetch', sValidator('param', type({ feedId: FeedIdSchema })), (c) => { throw new Error('Not implemented') })
