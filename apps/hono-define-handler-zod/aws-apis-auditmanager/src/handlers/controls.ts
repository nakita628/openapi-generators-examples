import { Hono } from 'hono'
import {
  postControlsHandler,
  getControlsControlIdHandler,
  putControlsControlIdHandler,
  deleteControlsControlIdHandler,
} from '../routes'

export const controlsHandler = new Hono()
  .post(
    '/controls',
    postControlsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/controls/:controlId',
    getControlsControlIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/controls/:controlId',
    putControlsControlIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/controls/:controlId',
    deleteControlsControlIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
