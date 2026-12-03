import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ReadyForPickupSchema } from '../components'

export const orderIsReadyForPickupHandler = new Hono().put(
  '/order-is-ready-for-pickup',
  describeRoute({
    description:
      '<p>The "Ready for pickup" event lets the delivery partner know that the food has been cooked and is now ready for collection up from the restaurant.</p><p>When this event is received, it is important that you let your driver know that the order should now be collected from inside the restaurant. For example, this driver notification could take the form of an in-app notification or an SMS message.</p><p>This communication is needed to support restaurants who are unable to accommodate drivers inside their premises, as it allows restaurants to notify drivers waiting outside that they should come inside to collect their order.</p><p>NB&semi; This event can be sent by the restaurant at any point after the order is accepted by the restaurant (for instance, this event may be sent before the driver has arrived at the restaurant).</p>',
    responses: {
      '200': {
        description:
          'Upon successful receipt of the event, delivery partners should return a 200 HTTP status code indicating acknowledgement of transmission.',
      },
      default: {
        content: {
          'application/json': {
            schema: resolver(
              z.object({
                Details: z.string().exactOptional(),
                Message: z.string().exactOptional(),
                OrderId: z.string().exactOptional(),
                Timestamp: z.iso.datetime({ offset: true }).exactOptional(),
              }),
            ),
          },
        },
        description:
          'In the unlikely case of unknown errors, JUST EAT will log a raw response. If possible, the response should have the following format',
      },
    },
    summary: 'Order ready for pickup',
    tags: ['Order Delivery Webhooks', 'publicly-accessible'],
  }),
  validator('json', ReadyForPickupSchema),
  (c) => { throw new Error('Not implemented') },
)
