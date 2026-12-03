import { Elysia, t } from 'elysia'
import { RestaurantDeliveryFeesSchema } from '../../components/schemas'
import { DeliveryFeesModel } from './model'

export const deliveryFees = new Elysia()
  .model({ RestaurantDeliveryFees: RestaurantDeliveryFeesSchema })
  .get('/delivery-fees/:tenant', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: DeliveryFeesModel.getDeliveryFeesByTenantParams,
    query: DeliveryFeesModel.getDeliveryFeesByTenantQuery,
    response: {
      200: DeliveryFeesModel.getDeliveryFeesByTenantResponse200,
      400: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['DeliveryFee', 'publicly-accessible'],
      summary: 'Get restaurant delivery fees',
      description:
        'Retrieve delivery fees for many restaurants. Returns fees and minimum order values required for delivery orders.',
      operationId: 'getDeliveryFeesByTenant',
    },
  })
