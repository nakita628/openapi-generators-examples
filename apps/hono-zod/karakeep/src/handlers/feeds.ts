import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { FeedIdSchema } from '../components'

export const feedsHandler = new Hono()
  .get('/feeds', (c) => { throw new Error('Not implemented') })
  .post(
    '/feeds',
    sValidator(
      'json',
      z.object({
        name: z.string().min(1).max(100),
        url: z.url().max(2000),
        enabled: z.boolean(),
        importTags: z.boolean().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/feeds/:feedId', sValidator('param', z.object({ feedId: FeedIdSchema })), (c) => { throw new Error('Not implemented') })
  .delete('/feeds/:feedId', sValidator('param', z.object({ feedId: FeedIdSchema })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/feeds/:feedId',
    sValidator('param', z.object({ feedId: FeedIdSchema })),
    sValidator(
      'json',
      z.object({
        name: z.string().min(1).max(100).exactOptional(),
        url: z.url().max(2000).exactOptional(),
        enabled: z.boolean().exactOptional(),
        importTags: z.boolean().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/feeds/:feedId/fetch', sValidator('param', z.object({ feedId: FeedIdSchema })), (c) => { throw new Error('Not implemented') })
