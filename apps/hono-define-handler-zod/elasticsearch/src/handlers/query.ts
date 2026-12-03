import { Hono } from 'hono'
import {
  postQueryAsyncHandler,
  getQueryAsyncIdHandler,
  deleteQueryAsyncIdHandler,
  postQueryAsyncIdStopHandler,
  getQueryDataSourceNameHandler,
  putQueryDataSourceNameHandler,
  deleteQueryDataSourceNameHandler,
  getQueryDatasetNameHandler,
  putQueryDatasetNameHandler,
  deleteQueryDatasetNameHandler,
  getQueryViewNameHandler,
  putQueryViewNameHandler,
  deleteQueryViewNameHandler,
  getQueryDataSourceHandler,
  getQueryDatasetHandler,
  getQueryQueriesIdHandler,
  getQueryViewHandler,
  getQueryQueriesHandler,
  postQueryHandler,
} from '../routes'

export const queryHandler = new Hono()
  .post(
    '/_query/async',
    postQueryAsyncHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_query/async/:id',
    getQueryAsyncIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/_query/async/:id',
    deleteQueryAsyncIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_query/async/:id/stop',
    postQueryAsyncIdStopHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_query/data_source/:name',
    getQueryDataSourceNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_query/data_source/:name',
    putQueryDataSourceNameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/_query/data_source/:name',
    deleteQueryDataSourceNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_query/dataset/:name',
    getQueryDatasetNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_query/dataset/:name',
    putQueryDatasetNameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/_query/dataset/:name',
    deleteQueryDatasetNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_query/view/:name',
    getQueryViewNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_query/view/:name',
    putQueryViewNameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/_query/view/:name',
    deleteQueryViewNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_query/data_source',
    getQueryDataSourceHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_query/dataset',
    getQueryDatasetHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_query/queries/:id',
    getQueryQueriesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_query/view',
    getQueryViewHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_query/queries',
    getQueryQueriesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_query',
    postQueryHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
