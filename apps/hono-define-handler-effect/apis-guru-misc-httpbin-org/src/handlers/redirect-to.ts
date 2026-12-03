import { Hono } from 'hono'
import {
  getRedirectToHandler,
  putRedirectToHandler,
  postRedirectToHandler,
  deleteRedirectToHandler,
  patchRedirectToHandler,
  traceRedirectToHandler,
} from '../routes'

export const redirectToHandler = new Hono()
  .get(
    '/redirect-to',
    getRedirectToHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/redirect-to',
    putRedirectToHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/redirect-to',
    postRedirectToHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/redirect-to',
    deleteRedirectToHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/redirect-to',
    patchRedirectToHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .on(
    'TRACE',
    '/redirect-to',
    traceRedirectToHandler(async (c) => { throw new Error('Not implemented') }),
  )
