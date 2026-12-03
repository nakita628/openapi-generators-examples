import { Elysia } from 'elysia'
import {
  PickupServicesPickupServiceSchema,
  ShippingsettingsGetSupportedPickupServicesResponseSchema,
} from '../../components/schemas'
import { SupportedpickupservicesModel } from './model'

export const supportedpickupservices = new Elysia()
  .model({
    PickupServicesPickupService: PickupServicesPickupServiceSchema,
    ShippingsettingsGetSupportedPickupServicesResponse:
      ShippingsettingsGetSupportedPickupServicesResponseSchema,
  })
  .get('/:cssGroupId/supportedPickupServices', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SupportedpickupservicesModel.contentShippingsettingsGetsupportedpickupservicesParams,
    query: SupportedpickupservicesModel.contentShippingsettingsGetsupportedpickupservicesQuery,
    response: { 200: 'ShippingsettingsGetSupportedPickupServicesResponse' },
    detail: {
      tags: ['shippingsettings'],
      description: 'Retrieves supported pickup services for an account.',
      operationId: 'content.shippingsettings.getsupportedpickupservices',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
    },
  })
