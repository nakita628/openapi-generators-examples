import { Hono } from 'hono'
import {
  postV1ShoppersSubaccountHandler,
  getV1ShoppersShopperIdHandler,
  postV1ShoppersShopperIdHandler,
  deleteV1ShoppersShopperIdHandler,
  putV1ShoppersShopperIdFactorsPasswordHandler,
  getV1ShoppersShopperIdStatusHandler,
} from '../routes'

export const v1Handler = new Hono()
  .post(
    '/v1/shoppers/subaccount',
    postV1ShoppersSubaccountHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/shoppers/:shopperId',
    getV1ShoppersShopperIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/shoppers/:shopperId',
    postV1ShoppersShopperIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/shoppers/:shopperId',
    deleteV1ShoppersShopperIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/shoppers/:shopperId/factors/password',
    putV1ShoppersShopperIdFactorsPasswordHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/shoppers/:shopperId/status',
    getV1ShoppersShopperIdStatusHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
