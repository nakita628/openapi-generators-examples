import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const webhooksHandler = new Hono()
  .get('/webhooks/registrations', (c) => { throw new Error('Not implemented') })
  .post(
    '/webhooks/registrations',
    sValidator(
      'json',
      z.object({
        topic: z
          .enum([
            'listings/update',
            'listings/publish',
            'listings/bumps-ran-out',
            'orders/create',
            'orders/update',
            'payments/create',
            'payments/update',
            'app/uninstalled',
          ])
          .meta({
            description:
              'Valid values: listings/update, listings/publish, listings/bumps-ran-out, orders/create, orders/update, payments/create, payments/update, app/uninstalled',
          }),
        url: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/webhooks/registrations/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/webhooks/registrations/:id',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
