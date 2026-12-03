import { Hono } from 'hono'
import {
  getNetworkFeatureConfigsHandler,
  postNetworkFeatureConfigsHandler,
  getNetworkFeatureConfigsIdHandler,
  putNetworkFeatureConfigsIdHandler,
  deleteNetworkFeatureConfigsIdHandler,
  patchNetworkFeatureConfigsIdHandler,
} from '../routes'

export const networkFeatureConfigsHandler = new Hono()
  .get(
    '/network-feature-configs',
    getNetworkFeatureConfigsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/network-feature-configs',
    postNetworkFeatureConfigsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/network-feature-configs/:id',
    getNetworkFeatureConfigsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/network-feature-configs/:id',
    putNetworkFeatureConfigsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/network-feature-configs/:id',
    deleteNetworkFeatureConfigsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/network-feature-configs/:id',
    patchNetworkFeatureConfigsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
