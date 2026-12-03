import { Hono } from 'hono'
import {
  getStatusCodesHandler,
  putStatusCodesHandler,
  postStatusCodesHandler,
  deleteStatusCodesHandler,
  patchStatusCodesHandler,
  traceStatusCodesHandler,
} from '../routes'

export const statusHandler = new Hono()
  .get(
    '/status/:codes',
    getStatusCodesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/status/:codes',
    putStatusCodesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/status/:codes',
    postStatusCodesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/status/:codes',
    deleteStatusCodesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/status/:codes',
    patchStatusCodesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .on(
    'TRACE',
    '/status/:codes',
    traceStatusCodesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
