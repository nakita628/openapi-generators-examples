import { Hono } from 'hono'
import {
  getDataStreamNameHandler,
  putDataStreamNameHandler,
  deleteDataStreamNameHandler,
  getDataStreamStatsHandler,
  getDataStreamNameStatsHandler,
  getDataStreamNameLifecycleHandler,
  putDataStreamNameLifecycleHandler,
  deleteDataStreamNameLifecycleHandler,
  getDataStreamNameOptionsHandler,
  putDataStreamNameOptionsHandler,
  deleteDataStreamNameOptionsHandler,
  getDataStreamHandler,
  getDataStreamNameMappingsHandler,
  putDataStreamNameMappingsHandler,
  getDataStreamNameSettingsHandler,
  putDataStreamNameSettingsHandler,
  postDataStreamMigrateNameHandler,
  postDataStreamModifyHandler,
  postDataStreamPromoteNameHandler,
} from '../routes'

export const dataStreamHandler = new Hono()
  .get(
    '/_data_stream/:name',
    getDataStreamNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_data_stream/:name',
    putDataStreamNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/_data_stream/:name',
    deleteDataStreamNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_data_stream/_stats',
    getDataStreamStatsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_data_stream/:name/_stats',
    getDataStreamNameStatsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_data_stream/:name/_lifecycle',
    getDataStreamNameLifecycleHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_data_stream/:name/_lifecycle',
    putDataStreamNameLifecycleHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/_data_stream/:name/_lifecycle',
    deleteDataStreamNameLifecycleHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_data_stream/:name/_options',
    getDataStreamNameOptionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_data_stream/:name/_options',
    putDataStreamNameOptionsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/_data_stream/:name/_options',
    deleteDataStreamNameOptionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_data_stream',
    getDataStreamHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_data_stream/:name/_mappings',
    getDataStreamNameMappingsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_data_stream/:name/_mappings',
    putDataStreamNameMappingsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_data_stream/:name/_settings',
    getDataStreamNameSettingsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_data_stream/:name/_settings',
    putDataStreamNameSettingsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_data_stream/_migrate/:name',
    postDataStreamMigrateNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_data_stream/_modify',
    postDataStreamModifyHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_data_stream/_promote/:name',
    postDataStreamPromoteNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
