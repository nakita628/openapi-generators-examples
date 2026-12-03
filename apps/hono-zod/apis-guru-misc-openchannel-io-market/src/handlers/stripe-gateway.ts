import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const stripeGatewayHandler = new Hono()
  .get(
    '/stripe-gateway/developer/:developerId/accounts',
    sValidator('param', z.object({ developerId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/stripe-gateway/developer/:developerId/accounts',
    sValidator('param', z.object({ developerId: z.string() })),
    sValidator('query', z.object({ redirectUrl: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/stripe-gateway/developer/:developerId/accounts/:stripeId',
    sValidator('param', z.object({ developerId: z.string(), stripeId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stripe-gateway/user/:userId/cards',
    sValidator('param', z.object({ userId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/stripe-gateway/user/:userId/cards',
    sValidator('param', z.object({ userId: z.string() })),
    sValidator('query', z.object({ token: z.string(), isDefault: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/stripe-gateway/user/:userId/cards/:cardId',
    sValidator('param', z.object({ userId: z.string(), cardId: z.string() })),
    sValidator(
      'query',
      z.object({
        isDefault: z.stringbool().exactOptional(),
        address_city: z.string().exactOptional(),
        address_country: z.string().exactOptional(),
        address_line1: z.string().exactOptional(),
        address_line2: z.string().exactOptional(),
        address_state: z.string().exactOptional(),
        address_zip: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/stripe-gateway/user/:userId/cards/:cardId',
    sValidator('param', z.object({ userId: z.string(), cardId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
