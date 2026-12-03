import { Hono } from 'hono'
import {
  getOverlaysHandler,
  postOverlaysHandler,
  getOverlaysIdHandler,
  deleteOverlaysIdHandler,
  patchOverlaysIdHandler,
} from '../routes'

export const overlaysHandler = new Hono()
  .get(
    '/overlays',
    getOverlaysHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/overlays',
    postOverlaysHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/overlays/:id',
    getOverlaysIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/overlays/:id',
    deleteOverlaysIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/overlays/:id',
    patchOverlaysIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
