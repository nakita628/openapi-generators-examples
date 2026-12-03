import { Hono } from 'hono'
import {
  postResourceControlsHandler,
  putResourceControlsIdHandler,
  deleteResourceControlsIdHandler,
} from '../routes'

export const resourceControlsHandler = new Hono()
  .post(
    '/resource_controls',
    postResourceControlsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/resource_controls/:id',
    putResourceControlsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/resource_controls/:id',
    deleteResourceControlsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
