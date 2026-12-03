import { Hono } from 'hono'
import {
  getVarPathHandler,
  putVarPathHandler,
  postVarPathHandler,
  deleteVarPathHandler,
} from '../routes'

export const varHandler = new Hono()
  .get(
    '/var/:path',
    getVarPathHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/var/:path',
    putVarPathHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/var/:path',
    postVarPathHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/var/:path',
    deleteVarPathHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
