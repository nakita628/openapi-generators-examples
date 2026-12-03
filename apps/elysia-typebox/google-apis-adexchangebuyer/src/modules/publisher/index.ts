import { Elysia } from 'elysia'
import {
  DimensionSchema,
  DimensionDimensionValueSchema,
  GetPublisherProfilesByAccountIdResponseSchema,
  MobileApplicationSchema,
  PublisherProfileApiProtoSchema,
  PublisherProvidedForecastSchema,
  SellerSchema,
} from '../../components/schemas'
import { PublisherModel } from './model'

export const publisher = new Elysia()
  .model({
    Dimension: DimensionSchema,
    DimensionDimensionValue: DimensionDimensionValueSchema,
    GetPublisherProfilesByAccountIdResponse: GetPublisherProfilesByAccountIdResponseSchema,
    MobileApplication: MobileApplicationSchema,
    PublisherProfileApiProto: PublisherProfileApiProtoSchema,
    PublisherProvidedForecast: PublisherProvidedForecastSchema,
    Seller: SellerSchema,
  })
  .get('/publisher/:accountId/profiles', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: PublisherModel.adexchangebuyerPubprofilesListParams,
    query: PublisherModel.adexchangebuyerPubprofilesListQuery,
    response: { 200: 'GetPublisherProfilesByAccountIdResponse' },
    detail: {
      tags: ['pubprofiles'],
      description: 'Gets the requested publisher profile(s) by publisher accountId.',
      operationId: 'adexchangebuyer.pubprofiles.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adexchange.buyer'],
          Oauth2c: ['https://www.googleapis.com/auth/adexchange.buyer'],
        },
      ],
    },
  })
