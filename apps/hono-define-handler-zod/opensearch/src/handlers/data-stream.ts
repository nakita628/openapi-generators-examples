import { Hono } from 'hono'
import {
  getDataStreamHandler,
  getDataStreamStatsHandler,
  getDataStreamNameHandler,
  putDataStreamNameHandler,
  deleteDataStreamNameHandler,
  getDataStreamNameStatsHandler,
} from '../routes'

export const dataStreamHandler = new Hono()
  .get(
    '/_data_stream',
    getDataStreamHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_data_stream/_stats',
    getDataStreamStatsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_data_stream/:name',
    getDataStreamNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_data_stream/:name',
    putDataStreamNameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/_data_stream/:name',
    deleteDataStreamNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_data_stream/:name/_stats',
    getDataStreamNameStatsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
