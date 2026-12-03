import { Hono } from 'hono'
import {
  postScopeHandler,
  getScopeJobHandler,
  putScopeJobHandler,
  postScopeJobHandler,
  deleteScopeJobHandler,
  headScopeJobHandler,
} from '../routes'

export const scopeHandler = new Hono()
  .post(
    '/scope',
    postScopeHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/scope/:job',
    getScopeJobHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/scope/:job',
    putScopeJobHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/scope/:job',
    postScopeJobHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/scope/:job',
    deleteScopeJobHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .on(
    'HEAD',
    '/scope/:job',
    headScopeJobHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
