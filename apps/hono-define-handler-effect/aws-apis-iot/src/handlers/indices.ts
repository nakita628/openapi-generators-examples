import { Hono } from 'hono'
import {
  getIndicesIndexNameHandler,
  postIndicesBucketsHandler,
  postIndicesCardinalityHandler,
  postIndicesPercentilesHandler,
  postIndicesStatisticsHandler,
  getIndicesHandler,
  postIndicesSearchHandler,
} from '../routes'

export const indicesHandler = new Hono()
  .get(
    '/indices/:indexName',
    getIndicesIndexNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/indices/buckets',
    postIndicesBucketsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/indices/cardinality',
    postIndicesCardinalityHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/indices/percentiles',
    postIndicesPercentilesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/indices/statistics',
    postIndicesStatisticsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/indices',
    getIndicesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/indices/search',
    postIndicesSearchHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
