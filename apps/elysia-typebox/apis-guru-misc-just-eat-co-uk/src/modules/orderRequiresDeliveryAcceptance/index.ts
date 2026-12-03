import { Elysia, t } from 'elysia'
import {
  ConnectorderSchema,
  ConnectorderListSchema,
  OrderItemRestrictionSchema,
} from '../../components/schemas'
import { OrderRequiresDeliveryAcceptanceModel } from './model'

export const orderRequiresDeliveryAcceptance = new Elysia()
  .model({
    Connectorder: ConnectorderSchema,
    ConnectorderList: ConnectorderListSchema,
    OrderItemRestriction: OrderItemRestrictionSchema,
  })
  .put('/order-requires-delivery-acceptance', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ConnectorderList',
    response: {
      201: t.Void(),
      default:
        OrderRequiresDeliveryAcceptanceModel.putOrderRequiresDeliveryAcceptanceResponsedefault,
    },
    detail: {
      tags: ['Order Delivery Webhooks', 'publicly-accessible'],
      summary: 'Order requires delivery acceptance',
      description:
        'This webhook will be invoked when we have determined that an order is required acceptance for delivery. Upon receiving the request, the order should be scheduled for pickup by a courier/driver. We expect an immediate `201` response from this webhook to denote that you have received the request.',
      operationId: 'putOrderRequiresDeliveryAcceptance',
    },
  })
