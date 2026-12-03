import { Hono } from 'hono'
import {
  getVolumesHandler,
  postVolumesHandler,
  getVolumesNameHandler,
  deleteVolumesNameHandler,
  patchVolumesNameHandler,
} from '../routes'

export const volumesHandler = new Hono()
  .get(
    '/volumes',
    getVolumesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/volumes',
    postVolumesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/volumes/:name',
    getVolumesNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/volumes/:name',
    deleteVolumesNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/volumes/:name',
    patchVolumesNameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
