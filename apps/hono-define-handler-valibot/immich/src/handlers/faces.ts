import { Hono } from 'hono'
import {
  getFacesHandler,
  postFacesHandler,
  putFacesIdHandler,
  deleteFacesIdHandler,
} from '../routes'

export const facesHandler = new Hono()
  .get(
    '/faces',
    getFacesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/faces',
    postFacesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/faces/:id',
    putFacesIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/faces/:id',
    deleteFacesIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
