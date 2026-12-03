import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const webhooksHandler = new Hono()
  .get('/webhooks/registrations', (c) => { throw new Error('Not implemented') })
  .post(
    '/webhooks/registrations',
    sValidator(
      'json',
      v.object({
        topic: v.pipe(
          v.picklist([
            'listings/update',
            'listings/publish',
            'listings/bumps-ran-out',
            'orders/create',
            'orders/update',
            'payments/create',
            'payments/update',
            'app/uninstalled',
          ]),
          v.description(
            'Valid values: listings/update, listings/publish, listings/bumps-ran-out, orders/create, orders/update, payments/create, payments/update, app/uninstalled',
          ),
        ),
        url: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/webhooks/registrations/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/webhooks/registrations/:id',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
