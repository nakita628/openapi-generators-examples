import { Hono } from 'hono'
import {
  postV1CompileHandler,
  getV1ConfigHandler,
  getV1DataPathHandler,
  putV1DataPathHandler,
  postV1DataPathHandler,
  deleteV1DataPathHandler,
  patchV1DataPathHandler,
  getV1PoliciesHandler,
  getV1PoliciesIdHandler,
  putV1PoliciesIdHandler,
  deleteV1PoliciesIdHandler,
  getV1QueryHandler,
  postV1QueryHandler,
} from '../routes'

export const v1Handler = new Hono()
  .post(
    '/v1/compile',
    postV1CompileHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/config',
    getV1ConfigHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/data/:path',
    getV1DataPathHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/data/:path',
    putV1DataPathHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/data/:path',
    postV1DataPathHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/data/:path',
    deleteV1DataPathHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/data/:path',
    patchV1DataPathHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/policies',
    getV1PoliciesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/policies/:id',
    getV1PoliciesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/policies/:id',
    putV1PoliciesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/policies/:id',
    deleteV1PoliciesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/query',
    getV1QueryHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/query',
    postV1QueryHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
