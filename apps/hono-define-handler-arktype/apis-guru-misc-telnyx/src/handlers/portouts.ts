import { Hono } from 'hono'
import {
  getPortoutsHandler,
  getPortoutsIdHandler,
  getPortoutsIdCommentsHandler,
  postPortoutsIdCommentsHandler,
  patchPortoutsIdStatusHandler,
} from '../routes'

export const portoutsHandler = new Hono()
  .get(
    '/portouts',
    getPortoutsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/portouts/:id',
    getPortoutsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/portouts/:id/comments',
    getPortoutsIdCommentsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/portouts/:id/comments',
    postPortoutsIdCommentsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/portouts/:id/:status',
    patchPortoutsIdStatusHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
