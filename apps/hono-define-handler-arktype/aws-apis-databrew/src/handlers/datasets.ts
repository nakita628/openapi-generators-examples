import { Hono } from 'hono'
import {
  getDatasetsHandler,
  postDatasetsHandler,
  getDatasetsNameHandler,
  putDatasetsNameHandler,
  deleteDatasetsNameHandler,
} from '../routes'

export const datasetsHandler = new Hono()
  .get(
    '/datasets',
    getDatasetsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/datasets',
    postDatasetsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/datasets/:name',
    getDatasetsNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/datasets/:name',
    putDatasetsNameHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/datasets/:name',
    deleteDatasetsNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
