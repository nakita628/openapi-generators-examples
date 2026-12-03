import { Elysia, t } from 'elysia'
import {
  ItemV2Schema,
  LocationSchema,
  OrderReadyForPreparationSchema,
} from '../../components/schemas'
import { OrderReadyForPreparationSyncModel } from './model'

export const orderReadyForPreparationSync = new Elysia()
  .model({
    ItemV2: ItemV2Schema,
    Location: LocationSchema,
    OrderReadyForPreparation: OrderReadyForPreparationSchema,
  })
  .post('/order-ready-for-preparation-sync', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'OrderReadyForPreparation',
    response: { 200: t.Void() },
    detail: {
      tags: ['Order Webhooks', 'publicly-accessible'],
      summary: 'Order ready for preparation (sync)',
      description:
        'This webhook will be invoked when we have determined that an order is ready for preparation. Upon receiving the request, you should perform any preparation-related activities, such as sending the order to the POS system / kitchen screen.\n',
      operationId: 'postOrderReadyForPreparationSync',
    },
  })
