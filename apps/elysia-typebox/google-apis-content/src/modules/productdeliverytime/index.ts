import { Elysia, t } from 'elysia'
import {
  DeliveryAreaSchema,
  DeliveryAreaPostalCodeRangeSchema,
  ProductDeliveryTimeSchema,
  ProductDeliveryTimeAreaDeliveryTimeSchema,
  ProductDeliveryTimeAreaDeliveryTimeDeliveryTimeSchema,
  ProductIdSchema,
} from '../../components/schemas'
import { ProductdeliverytimeModel } from './model'

export const productdeliverytime = new Elysia()
  .model({
    DeliveryArea: DeliveryAreaSchema,
    DeliveryAreaPostalCodeRange: DeliveryAreaPostalCodeRangeSchema,
    ProductDeliveryTime: ProductDeliveryTimeSchema,
    ProductDeliveryTimeAreaDeliveryTime: ProductDeliveryTimeAreaDeliveryTimeSchema,
    ProductDeliveryTimeAreaDeliveryTimeDeliveryTime:
      ProductDeliveryTimeAreaDeliveryTimeDeliveryTimeSchema,
    ProductId: ProductIdSchema,
  })
  .post('/:cssGroupId/productdeliverytime', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ProductdeliverytimeModel.contentProductdeliverytimeCreateParams,
    query: ProductdeliverytimeModel.contentProductdeliverytimeCreateQuery,
    body: 'ProductDeliveryTime',
    response: { 200: 'ProductDeliveryTime' },
    detail: {
      tags: ['productdeliverytime'],
      description: 'Creates or updates the delivery time of a product.',
      operationId: 'content.productdeliverytime.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
    },
  })
  .get('/:cssGroupId/productdeliverytime/:productId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProductdeliverytimeModel.contentProductdeliverytimeGetParams,
    query: ProductdeliverytimeModel.contentProductdeliverytimeGetQuery,
    response: { 200: 'ProductDeliveryTime' },
    detail: {
      tags: ['productdeliverytime'],
      description: 'Gets `productDeliveryTime` by `productId`.',
      operationId: 'content.productdeliverytime.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
    },
  })
  .delete('/:cssGroupId/productdeliverytime/:productId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProductdeliverytimeModel.contentProductdeliverytimeDeleteParams,
    query: ProductdeliverytimeModel.contentProductdeliverytimeDeleteQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['productdeliverytime'],
      description: 'Deletes the delivery time of a product.',
      operationId: 'content.productdeliverytime.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
    },
  })
