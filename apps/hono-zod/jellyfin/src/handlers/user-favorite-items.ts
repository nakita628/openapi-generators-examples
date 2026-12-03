import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const userFavoriteItemsHandler = new Hono()
  .post(
    '/UserFavoriteItems/:itemId',
    sValidator('param', z.object({ itemId: z.uuid() })),
    sValidator('query', z.object({ userId: z.uuid().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/UserFavoriteItems/:itemId',
    sValidator('param', z.object({ itemId: z.uuid() })),
    sValidator('query', z.object({ userId: z.uuid().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
