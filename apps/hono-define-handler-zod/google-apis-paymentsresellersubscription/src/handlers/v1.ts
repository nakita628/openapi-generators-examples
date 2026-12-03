import { Hono } from 'hono'
import {
  getV1NameHandler,
  postV1NameCancelHandler,
  postV1NameEntitleHandler,
  postV1NameExtendHandler,
  postV1NameUndoCancelHandler,
  getV1ParentProductsHandler,
  getV1ParentPromotionsHandler,
  postV1ParentPromotionsFindEligibleHandler,
  postV1ParentSubscriptionsHandler,
  postV1ParentSubscriptionsProvisionHandler,
} from '../routes'

export const v1Handler = new Hono()
  .get(
    '/v1/:name',
    getV1NameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:name:cancel',
    postV1NameCancelHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:name:entitle',
    postV1NameEntitleHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:name:extend',
    postV1NameExtendHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:name:undoCancel',
    postV1NameUndoCancelHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:parent/products',
    getV1ParentProductsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:parent/promotions',
    getV1ParentPromotionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:parent/promotions:findEligible',
    postV1ParentPromotionsFindEligibleHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:parent/subscriptions',
    postV1ParentSubscriptionsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:parent/subscriptions:provision',
    postV1ParentSubscriptionsProvisionHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
