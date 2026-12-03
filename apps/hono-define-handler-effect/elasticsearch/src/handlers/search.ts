import { Hono } from 'hono'
import {
  getSearchScrollHandler,
  postSearchScrollHandler,
  deleteSearchScrollHandler,
  getSearchScrollScrollIdHandler,
  postSearchScrollScrollIdHandler,
  deleteSearchScrollScrollIdHandler,
  getSearchHandler,
  postSearchHandler,
  getSearchTemplateHandler,
  postSearchTemplateHandler,
} from '../routes'

export const searchHandler = new Hono()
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
    deleteSearchScrollHandler(async (c, { json }) => { throw new Error('Not implemented') }),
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
    deleteSearchScrollScrollIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_search',
    getSearchHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_search',
    postSearchHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_search/template',
    getSearchTemplateHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_search/template',
    postSearchTemplateHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
