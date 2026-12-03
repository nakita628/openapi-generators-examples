import { Hono } from 'hono'
import {
  getVariationSetIndexHandler,
  postVariationSetIndexHandler,
  getVariationSetAnalyzeIdHandler,
  getVariationSetArchiveYearMonthDayHandler,
  getVariationSetIdHandler,
  putVariationSetIdHandler,
  deleteVariationSetIdHandler,
} from '../routes'

export const variationHandler = new Hono()
  .get(
    '/variation/set/',
    getVariationSetIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/variation/set/',
    postVariationSetIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/variation/set/analyze/:id',
    getVariationSetAnalyzeIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/variation/set/archive/:year/:month/:day',
    getVariationSetArchiveYearMonthDayHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/variation/set/:id',
    getVariationSetIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/variation/set/:id',
    putVariationSetIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/variation/set/:id',
    deleteVariationSetIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
