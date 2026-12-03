import { Hono } from 'hono'
import {
  getStandardsHandler,
  putStandardsIdHandler,
  getStandardsScoresResourceTypeHandler,
  getStandardsScoresResourceTypeIdHandler,
} from '../routes'

export const standardsHandler = new Hono()
  .get(
    '/standards',
    getStandardsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/standards/:id',
    putStandardsIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/standards/scores/:resource_type',
    getStandardsScoresResourceTypeHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/standards/scores/:resource_type/:id',
    getStandardsScoresResourceTypeIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
