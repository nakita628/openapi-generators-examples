import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'

export const webhooksHandler = new Hono()
  .get(
    '/webhooks/registrations',
    describeRoute({
      description: 'Get webhook registrations',
      responses: { default: { description: 'Unexpected error' } },
      summary: 'Get webhook registrations',
      tags: ['webhooks'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhooks/registrations',
    describeRoute({
      description: 'Register a webhook',
      responses: { default: { description: 'Unexpected error' } },
      summary: 'Register a webhook',
      tags: ['webhooks'],
    }),
    validator(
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
  .get(
    '/webhooks/registrations/:id',
    describeRoute({
      description: 'Get details of a webhook registration',
      responses: { default: { description: 'Unexpected error' } },
      summary: 'Get details of a webhook registration',
      tags: ['webhooks'],
    }),
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/webhooks/registrations/:id',
    describeRoute({
      description: 'Remove a webhook',
      responses: { default: { description: 'Unexpected error' } },
      summary: 'Remove a webhook',
      tags: ['webhooks'],
    }),
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
