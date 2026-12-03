import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const stripeGatewayHandler = new Hono()
  .get(
    '/stripe-gateway/developer/:developerId/accounts',
    sValidator('param', type({ developerId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/stripe-gateway/developer/:developerId/accounts',
    sValidator('param', type({ developerId: 'string' })),
    sValidator('query', type({ redirectUrl: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/stripe-gateway/developer/:developerId/accounts/:stripeId',
    sValidator('param', type({ developerId: 'string', stripeId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stripe-gateway/user/:userId/cards',
    sValidator('param', type({ userId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/stripe-gateway/user/:userId/cards',
    sValidator('param', type({ userId: 'string' })),
    sValidator(
      'query',
      type({
        token: 'string',
        'isDefault?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/stripe-gateway/user/:userId/cards/:cardId',
    sValidator('param', type({ userId: 'string', cardId: 'string' })),
    sValidator(
      'query',
      type({
        'isDefault?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'address_city?': 'string',
        'address_country?': 'string',
        'address_line1?': 'string',
        'address_line2?': 'string',
        'address_state?': 'string',
        'address_zip?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/stripe-gateway/user/:userId/cards/:cardId',
    sValidator('param', type({ userId: 'string', cardId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
