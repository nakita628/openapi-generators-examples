import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const webhooksHandler = new Hono()
  .get('/webhooks/registrations', (c) => { throw new Error('Not implemented') })
  .post(
    '/webhooks/registrations',
    sValidator(
      'json',
      type({
        topic: type(
          "'listings/update' | 'listings/publish' | 'listings/bumps-ran-out' | 'orders/create' | 'orders/update' | 'payments/create' | 'payments/update' | 'app/uninstalled'",
        ).describe(
          'Valid values: listings/update, listings/publish, listings/bumps-ran-out, orders/create, orders/update, payments/create, payments/update, app/uninstalled',
        ),
        url: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/webhooks/registrations/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .delete('/webhooks/registrations/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
