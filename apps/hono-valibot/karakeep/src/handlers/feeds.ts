import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { FeedIdSchema } from '../components'

export const feedsHandler = new Hono()
  .get('/feeds', (c) => { throw new Error('Not implemented') })
  .post(
    '/feeds',
    sValidator(
      'json',
      v.object({
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
        url: v.pipe(v.string(), v.url(), v.maxCodePoints(2000)),
        enabled: v.boolean(),
        importTags: v.optional(v.boolean(), false),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/feeds/:feedId', sValidator('param', v.object({ feedId: FeedIdSchema })), (c) => { throw new Error('Not implemented') })
  .delete('/feeds/:feedId', sValidator('param', v.object({ feedId: FeedIdSchema })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/feeds/:feedId',
    sValidator('param', v.object({ feedId: FeedIdSchema })),
    sValidator(
      'json',
      v.partial(
        v.object({
          name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
          url: v.pipe(v.string(), v.url(), v.maxCodePoints(2000)),
          enabled: v.boolean(),
          importTags: v.boolean(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/feeds/:feedId/fetch', sValidator('param', v.object({ feedId: FeedIdSchema })), (c) => { throw new Error('Not implemented') })
