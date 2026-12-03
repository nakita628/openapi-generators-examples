import { Hono } from 'hono'
import {
  getToolHandler,
  postToolHandler,
  getToolIdHandler,
  deleteToolIdHandler,
  patchToolIdHandler,
} from '../routes'

export const toolHandler = new Hono()
  .get(
    '/tool',
    getToolHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/tool',
    postToolHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tool/:id',
    getToolIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/tool/:id',
    deleteToolIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/tool/:id',
    patchToolIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
