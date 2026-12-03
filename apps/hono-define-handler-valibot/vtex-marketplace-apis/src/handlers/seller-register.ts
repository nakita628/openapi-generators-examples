import { Hono } from 'hono'
import {
  getSellerRegisterPvtSellerLeadsHandler,
  postSellerRegisterPvtSellerLeadsHandler,
  getSellerRegisterPvtSellerLeadsSellerLeadIdHandler,
  putSellerRegisterPvtSellerLeadsSellerLeadIdHandler,
  deleteSellerRegisterPvtSellerLeadsSellerLeadIdHandler,
  putSellerRegisterPvtSellerLeadsSellerLeadIdSellerHandler,
  putSellerRegisterPvtSellerLeadsSellerLeadIdStatusHandler,
  getSellerRegisterPvtSellersHandler,
  postSellerRegisterPvtSellersHandler,
  getSellerRegisterPvtSellersSellerIdHandler,
  patchSellerRegisterPvtSellersSellerIdHandler,
  getSellerRegisterPvtSellersSellerIdCommissionsHandler,
  putSellerRegisterPvtSellersSellerIdCommissionsCategoriesHandler,
  getSellerRegisterPvtSellersSellerIdCommissionsCategoryIdHandler,
  putSellerRegisterPvtSellersSellerIdCommissionsCategoryIdHandler,
  deleteSellerRegisterPvtSellersSellerIdCommissionsCategoryIdHandler,
  getSellerRegisterPvtSellersSellerIdSalesChannelMappingHandler,
  putSellerRegisterPvtSellersSellerIdSalesChannelMappingHandler,
} from '../routes'

export const sellerRegisterHandler = new Hono()
  .get(
    '/seller-register/pvt/seller-leads',
    getSellerRegisterPvtSellerLeadsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/seller-register/pvt/seller-leads',
    postSellerRegisterPvtSellerLeadsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/seller-register/pvt/seller-leads/:sellerLeadId',
    getSellerRegisterPvtSellerLeadsSellerLeadIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/seller-register/pvt/seller-leads/:sellerLeadId',
    putSellerRegisterPvtSellerLeadsSellerLeadIdHandler(
      async (c, { param, query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/seller-register/pvt/seller-leads/:sellerLeadId',
    deleteSellerRegisterPvtSellerLeadsSellerLeadIdHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/seller-register/pvt/seller-leads/:sellerLeadId/seller',
    putSellerRegisterPvtSellerLeadsSellerLeadIdSellerHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/seller-register/pvt/seller-leads/:sellerLeadId/status',
    putSellerRegisterPvtSellerLeadsSellerLeadIdStatusHandler(
      async (c, { param, query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/seller-register/pvt/sellers',
    getSellerRegisterPvtSellersHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/seller-register/pvt/sellers',
    postSellerRegisterPvtSellersHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/seller-register/pvt/sellers/:sellerId',
    getSellerRegisterPvtSellersSellerIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/seller-register/pvt/sellers/:sellerId',
    patchSellerRegisterPvtSellersSellerIdHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/seller-register/pvt/sellers/:sellerId/commissions',
    getSellerRegisterPvtSellersSellerIdCommissionsHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/seller-register/pvt/sellers/:sellerId/commissions/categories',
    putSellerRegisterPvtSellersSellerIdCommissionsCategoriesHandler(
      async (c, { param, query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/seller-register/pvt/sellers/:sellerId/commissions/:categoryId',
    getSellerRegisterPvtSellersSellerIdCommissionsCategoryIdHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/seller-register/pvt/sellers/:sellerId/commissions/:categoryId',
    putSellerRegisterPvtSellersSellerIdCommissionsCategoryIdHandler(
      async (c, { param, query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/seller-register/pvt/sellers/:sellerId/commissions/:categoryId',
    deleteSellerRegisterPvtSellersSellerIdCommissionsCategoryIdHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/seller-register/pvt/sellers/:sellerId/sales-channel/mapping',
    getSellerRegisterPvtSellersSellerIdSalesChannelMappingHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/seller-register/pvt/sellers/:sellerId/sales-channel/mapping',
    putSellerRegisterPvtSellersSellerIdSalesChannelMappingHandler(
      async (c, { param, query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
