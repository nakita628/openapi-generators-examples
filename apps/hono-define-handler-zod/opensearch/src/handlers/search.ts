import { Hono } from 'hono'
import {
  getSearchHandler,
  postSearchHandler,
  getSearchPipelineHandler,
  getSearchPipelineIdHandler,
  putSearchPipelineIdHandler,
  deleteSearchPipelineIdHandler,
  deleteSearchPointInTimeHandler,
  getSearchPointInTimeAllHandler,
  deleteSearchPointInTimeAllHandler,
  getSearchScrollHandler,
  postSearchScrollHandler,
  deleteSearchScrollHandler,
  getSearchScrollScrollIdHandler,
  postSearchScrollScrollIdHandler,
  deleteSearchScrollScrollIdHandler,
  getSearchTemplateHandler,
  postSearchTemplateHandler,
} from '../routes'

export const searchHandler = new Hono()
  .get(
    '/_search',
    getSearchHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_search',
    postSearchHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_search/pipeline',
    getSearchPipelineHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_search/pipeline/:id',
    getSearchPipelineIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_search/pipeline/:id',
    putSearchPipelineIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/_search/pipeline/:id',
    deleteSearchPipelineIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/_search/point_in_time',
    deleteSearchPointInTimeHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_search/point_in_time/_all',
    getSearchPointInTimeAllHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/_search/point_in_time/_all',
    deleteSearchPointInTimeAllHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_search/scroll',
    getSearchScrollHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_search/scroll',
    postSearchScrollHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/_search/scroll',
    deleteSearchScrollHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_search/scroll/:scroll_id',
    getSearchScrollScrollIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_search/scroll/:scroll_id',
    postSearchScrollScrollIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/_search/scroll/:scroll_id',
    deleteSearchScrollScrollIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_search/template',
    getSearchTemplateHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_search/template',
    postSearchTemplateHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
