import { Hono } from 'hono'
import {
  getV1alpha2NameHandler,
  deleteV1alpha2NameHandler,
  patchV1alpha2NameHandler,
  postV1alpha2NameCancelHandler,
  getV1alpha2ParentWorkerPoolsHandler,
  postV1alpha2ParentWorkerPoolsHandler,
} from '../routes'

export const v1alpha2Handler = new Hono()
  .get(
    '/v1alpha2/:name',
    getV1alpha2NameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1alpha2/:name',
    deleteV1alpha2NameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1alpha2/:name',
    patchV1alpha2NameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1alpha2/:name:cancel',
    postV1alpha2NameCancelHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1alpha2/:parent/workerPools',
    getV1alpha2ParentWorkerPoolsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1alpha2/:parent/workerPools',
    postV1alpha2ParentWorkerPoolsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
