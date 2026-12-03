import { Hono } from 'hono'
import {
  getEqlSearchIdHandler,
  deleteEqlSearchIdHandler,
  getEqlSearchStatusIdHandler,
} from '../routes'

export const eqlHandler = new Hono()
  .get(
    '/_eql/search/:id',
    getEqlSearchIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/_eql/search/:id',
    deleteEqlSearchIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_eql/search/status/:id',
    getEqlSearchStatusIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
