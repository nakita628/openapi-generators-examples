import { Hono } from 'hono'
import {
  getSavedQueryIndexHandler,
  postSavedQueryIndexHandler,
  deleteSavedQueryIndexHandler,
  getSavedQueryInfoHandler,
  getSavedQueryDistinctColumnNameHandler,
  getSavedQueryExportIndexHandler,
  postSavedQueryImportIndexHandler,
  getSavedQueryRelatedColumnNameHandler,
  getSavedQueryPkHandler,
  putSavedQueryPkHandler,
  deleteSavedQueryPkHandler,
} from '../routes'

export const savedQueryHandler = new Hono()
  .get(
    '/saved_query/',
    getSavedQueryIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/saved_query/',
    postSavedQueryIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/saved_query/',
    deleteSavedQueryIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/saved_query/_info',
    getSavedQueryInfoHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/saved_query/distinct/:column_name',
    getSavedQueryDistinctColumnNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/saved_query/export/',
    getSavedQueryExportIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/saved_query/import/',
    postSavedQueryImportIndexHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/saved_query/related/:column_name',
    getSavedQueryRelatedColumnNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/saved_query/:pk',
    getSavedQueryPkHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/saved_query/:pk',
    putSavedQueryPkHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/saved_query/:pk',
    deleteSavedQueryPkHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
