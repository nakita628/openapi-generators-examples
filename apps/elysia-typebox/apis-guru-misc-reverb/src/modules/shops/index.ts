import { Elysia, t } from 'elysia'
import { ShopsModel } from './model'

export const shops = new Elysia()
  .get('/shops/:shop_id/storefronts', ({ params }) => { throw new Error('Not implemented') }, {
    params: ShopsModel.getShopsByShop_idStorefrontsParams,
    response: { default: t.Void() },
    detail: {
      tags: ['shops'],
      summary: 'Get storefront details on a shop.',
      description: 'Get storefront details on a shop.',
      operationId: 'getShopsByShop_idStorefronts',
    },
  })
  .get('/shops/:shop_id/shipping_profiles', ({ params }) => { throw new Error('Not implemented') }, {
    params: ShopsModel.getShopsByShop_idShipping_profilesParams,
    response: { default: t.Void() },
    detail: {
      tags: ['shops'],
      summary: 'List of shipping profiles for your shop',
      description: 'List of shipping profiles for your shop',
      operationId: 'getShopsByShop_idShipping_profiles',
      security: [{ oauth2: ['read_profile'] }],
    },
  })
  .get('/shops/:shop_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ShopsModel.getShopsByShop_idParams,
    query: ShopsModel.getShopsByShop_idQuery,
    response: { default: t.Void() },
    detail: {
      tags: ['shops'],
      summary: 'Get details on a shop.',
      description: 'Get details on a shop.',
      operationId: 'getShopsByShop_id',
    },
  })
  .get('/shops/:shop_id/feedback', ({ params }) => { throw new Error('Not implemented') }, {
    params: ShopsModel.getShopsByShop_idFeedbackParams,
    response: { default: t.Void() },
    detail: {
      tags: ['shops'],
      summary: "Get seller's feedback",
      description: "Get seller's feedback",
      operationId: 'getShopsByShop_idFeedback',
    },
  })
  .get('/shops/:shop_id/feedback/buyer', ({ params }) => { throw new Error('Not implemented') }, {
    params: ShopsModel.getShopsByShop_idFeedbackBuyerParams,
    response: { default: t.Void() },
    detail: {
      tags: ['shops'],
      summary: "Get seller's feedback as a buyer",
      description: "Get seller's feedback as a buyer",
      operationId: 'getShopsByShop_idFeedbackBuyer',
    },
  })
  .get('/shops/:shop_id/feedback/seller', ({ params }) => { throw new Error('Not implemented') }, {
    params: ShopsModel.getShopsByShop_idFeedbackSellerParams,
    response: { default: t.Void() },
    detail: {
      tags: ['shops'],
      summary: "Get seller's feedback as a seller",
      description: "Get seller's feedback as a seller",
      operationId: 'getShopsByShop_idFeedbackSeller',
    },
  })
