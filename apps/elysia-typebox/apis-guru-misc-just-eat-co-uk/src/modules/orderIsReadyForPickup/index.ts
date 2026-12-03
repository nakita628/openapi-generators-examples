import { Elysia, t } from 'elysia'
import { ReadyForPickupSchema } from '../../components/schemas'
import { OrderIsReadyForPickupModel } from './model'

export const orderIsReadyForPickup = new Elysia()
  .model({ ReadyForPickup: ReadyForPickupSchema })
  .put('/order-is-ready-for-pickup', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ReadyForPickup',
    response: {
      200: t.Void(),
      default: OrderIsReadyForPickupModel.putOrderIsReadyForPickupResponsedefault,
    },
    detail: {
      tags: ['Order Delivery Webhooks', 'publicly-accessible'],
      summary: 'Order ready for pickup',
      description:
        '<p>The "Ready for pickup" event lets the delivery partner know that the food has been cooked and is now ready for collection up from the restaurant.</p><p>When this event is received, it is important that you let your driver know that the order should now be collected from inside the restaurant. For example, this driver notification could take the form of an in-app notification or an SMS message.</p><p>This communication is needed to support restaurants who are unable to accommodate drivers inside their premises, as it allows restaurants to notify drivers waiting outside that they should come inside to collect their order.</p><p>NB&semi; This event can be sent by the restaurant at any point after the order is accepted by the restaurant (for instance, this event may be sent before the driver has arrived at the restaurant).</p>',
      operationId: 'putOrderIsReadyForPickup',
    },
  })
