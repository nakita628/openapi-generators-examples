import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const userPlayedItemsHandler = new Hono()
  .post(
    '/UserPlayedItems/:itemId',
    sValidator('param', z.object({ itemId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        userId: z.uuid().exactOptional(),
        datePlayed: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/UserPlayedItems/:itemId',
    sValidator('param', z.object({ itemId: z.uuid() })),
    sValidator('query', z.object({ userId: z.uuid().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
