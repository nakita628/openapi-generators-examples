import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const webhooksHandler = new Hono()
  .get('/webhooks/registrations', (c) => { throw new Error('Not implemented') })
  .post(
    '/webhooks/registrations',
    tbValidator(
      'json',
      Type.Object({
        topic: Type.Union(
          [
            Type.Literal('listings/update'),
            Type.Literal('listings/publish'),
            Type.Literal('listings/bumps-ran-out'),
            Type.Literal('orders/create'),
            Type.Literal('orders/update'),
            Type.Literal('payments/create'),
            Type.Literal('payments/update'),
            Type.Literal('app/uninstalled'),
          ],
          {
            description:
              'Valid values: listings/update, listings/publish, listings/bumps-ran-out, orders/create, orders/update, payments/create, payments/update, app/uninstalled',
          },
        ),
        url: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/webhooks/registrations/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/webhooks/registrations/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
