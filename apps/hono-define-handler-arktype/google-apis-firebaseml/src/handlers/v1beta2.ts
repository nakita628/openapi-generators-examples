import { Hono } from 'hono'
import {
  getV1beta2NameHandler,
  deleteV1beta2NameHandler,
  patchV1beta2NameHandler,
  getV1beta2NameDownloadHandler,
  getV1beta2ParentModelsHandler,
  postV1beta2ParentModelsHandler,
} from '../routes'

export const v1beta2Handler = new Hono()
  .get(
    '/v1beta2/:name',
    getV1beta2NameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1beta2/:name',
    deleteV1beta2NameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1beta2/:name',
    patchV1beta2NameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta2/:name:download',
    getV1beta2NameDownloadHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta2/:parent/models',
    getV1beta2ParentModelsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta2/:parent/models',
    postV1beta2ParentModelsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
