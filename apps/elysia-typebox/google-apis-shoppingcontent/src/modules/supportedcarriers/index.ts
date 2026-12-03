import { Elysia } from 'elysia'
import {
  CarriersCarrierSchema,
  ShippingsettingsGetSupportedCarriersResponseSchema,
} from '../../components/schemas'
import { SupportedcarriersModel } from './model'

export const supportedcarriers = new Elysia()
  .model({
    CarriersCarrier: CarriersCarrierSchema,
    ShippingsettingsGetSupportedCarriersResponse:
      ShippingsettingsGetSupportedCarriersResponseSchema,
  })
  .get('/:merchantId/supportedCarriers', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SupportedcarriersModel.contentShippingsettingsGetsupportedcarriersParams,
    query: SupportedcarriersModel.contentShippingsettingsGetsupportedcarriersQuery,
    response: { 200: 'ShippingsettingsGetSupportedCarriersResponse' },
    detail: {
      tags: ['shippingsettings'],
      description: 'Retrieves supported carriers and carrier services for an account.',
      operationId: 'content.shippingsettings.getsupportedcarriers',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
    },
  })
