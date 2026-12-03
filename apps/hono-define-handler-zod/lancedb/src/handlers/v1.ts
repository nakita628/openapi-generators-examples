import { Hono } from 'hono'
import {
  getV1TableIndexHandler,
  postV1TableNameCreateIndexHandler,
  postV1TableNameQueryIndexHandler,
  postV1TableNameInsertIndexHandler,
  postV1TableNameMergeInsertIndexHandler,
  postV1TableNameDeleteIndexHandler,
  postV1TableNameDropIndexHandler,
  postV1TableNameDescribeIndexHandler,
  postV1TableNameIndexListIndexHandler,
  postV1TableNameCreateIndexIndexHandler,
  postV1TableNameCreateScalarIndexIndexHandler,
  postV1TableNameIndexIndexNameDropIndexHandler,
} from '../routes'

export const v1Handler = new Hono()
  .get(
    '/v1/table/',
    getV1TableIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/table/:name/create/',
    postV1TableNameCreateIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/table/:name/query/',
    postV1TableNameQueryIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/table/:name/insert/',
    postV1TableNameInsertIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/table/:name/merge_insert/',
    postV1TableNameMergeInsertIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/table/:name/delete/',
    postV1TableNameDeleteIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/table/:name/drop/',
    postV1TableNameDropIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/table/:name/describe/',
    postV1TableNameDescribeIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/table/:name/index/list/',
    postV1TableNameIndexListIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/table/:name/create_index/',
    postV1TableNameCreateIndexIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/table/:name/create_scalar_index/',
    postV1TableNameCreateScalarIndexIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/table/:name/index/:index_name/drop/',
    postV1TableNameIndexIndexNameDropIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
