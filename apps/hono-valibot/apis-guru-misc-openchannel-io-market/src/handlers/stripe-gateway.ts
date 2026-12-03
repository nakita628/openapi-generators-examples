import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const stripeGatewayHandler = new Hono()
  .get(
    '/stripe-gateway/developer/:developerId/accounts',
    sValidator('param', v.object({ developerId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/stripe-gateway/developer/:developerId/accounts',
    sValidator('param', v.object({ developerId: v.string() })),
    sValidator('query', v.object({ redirectUrl: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/stripe-gateway/developer/:developerId/accounts/:stripeId',
    sValidator('param', v.object({ developerId: v.string(), stripeId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stripe-gateway/user/:userId/cards',
    sValidator('param', v.object({ userId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/stripe-gateway/user/:userId/cards',
    sValidator('param', v.object({ userId: v.string() })),
    sValidator(
      'query',
      v.object({
        token: v.string(),
        isDefault: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/stripe-gateway/user/:userId/cards/:cardId',
    sValidator('param', v.object({ userId: v.string(), cardId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          isDefault: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          address_city: v.string(),
          address_country: v.string(),
          address_line1: v.string(),
          address_line2: v.string(),
          address_state: v.string(),
          address_zip: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/stripe-gateway/user/:userId/cards/:cardId',
    sValidator('param', v.object({ userId: v.string(), cardId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
