import { Hono } from 'hono'
import {
  getFlowsHandler,
  postFlowsHandler,
  deleteFlowsHandler,
  patchFlowsHandler,
  getFlowsIdHandler,
  deleteFlowsIdHandler,
  patchFlowsIdHandler,
} from '../routes'

export const flowsHandler = new Hono()
  .get(
    '/flows',
    getFlowsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/flows',
    postFlowsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/flows',
    deleteFlowsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/flows',
    patchFlowsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/flows/:id',
    getFlowsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/flows/:id',
    deleteFlowsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/flows/:id',
    patchFlowsIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
