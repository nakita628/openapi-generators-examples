import { Hono } from 'hono'
import {
  getV1KeysApiCurrentSerialHandler,
  getV1KeysApiCustomSerialHandler,
  getV1KeysApiExpirySerialHandler,
  getV1KeysApiFindSerialHandler,
  postV1ProductsApiHandler,
  patchV1ProductsApiHandler,
  postV1ProductsApiCountHandler,
  postV1ProductsApiFindHandler,
  postV1ProductsApiListHandler,
  postV1ProductsApiSaveHandler,
  postV1ProductsApiSerialHandler,
  deleteV1ProductsApiSerialHandler,
  putV1SubscriptionsApiHandler,
  postV1SubscriptionsApiHandler,
  postV1SubscriptionsApiCountHandler,
  postV1SubscriptionsApiDisableHandler,
  patchV1SubscriptionsApiDisableHandler,
  postV1SubscriptionsApiEnableHandler,
  patchV1SubscriptionsApiEnableHandler,
  postV1SubscriptionsApiFindHandler,
  postV1SubscriptionsApiListHandler,
  postV1SubscriptionsApiSaveHandler,
  postV1SubscriptionsApiSerialHandler,
  deleteV1SubscriptionsApiSerialHandler,
} from '../routes'

export const v1Handler = new Hono()
  .get(
    '/v1/KeysApi/Current/:serial',
    getV1KeysApiCurrentSerialHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/KeysApi/Custom/:serial',
    getV1KeysApiCustomSerialHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/KeysApi/Expiry/:serial',
    getV1KeysApiExpirySerialHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/KeysApi/Find/:serial',
    getV1KeysApiFindSerialHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/ProductsApi',
    postV1ProductsApiHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/ProductsApi',
    patchV1ProductsApiHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/ProductsApi/Count',
    postV1ProductsApiCountHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/ProductsApi/Find',
    postV1ProductsApiFindHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/ProductsApi/List',
    postV1ProductsApiListHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/ProductsApi/Save',
    postV1ProductsApiSaveHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/ProductsApi/:serial',
    postV1ProductsApiSerialHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/ProductsApi/:serial',
    deleteV1ProductsApiSerialHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/SubscriptionsApi',
    putV1SubscriptionsApiHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/SubscriptionsApi',
    postV1SubscriptionsApiHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/SubscriptionsApi/Count',
    postV1SubscriptionsApiCountHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/SubscriptionsApi/Disable',
    postV1SubscriptionsApiDisableHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/SubscriptionsApi/Disable',
    patchV1SubscriptionsApiDisableHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/SubscriptionsApi/Enable',
    postV1SubscriptionsApiEnableHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/SubscriptionsApi/Enable',
    patchV1SubscriptionsApiEnableHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/SubscriptionsApi/Find',
    postV1SubscriptionsApiFindHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/SubscriptionsApi/List',
    postV1SubscriptionsApiListHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/SubscriptionsApi/Save',
    postV1SubscriptionsApiSaveHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/SubscriptionsApi/:serial',
    postV1SubscriptionsApiSerialHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/SubscriptionsApi/:serial',
    deleteV1SubscriptionsApiSerialHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
