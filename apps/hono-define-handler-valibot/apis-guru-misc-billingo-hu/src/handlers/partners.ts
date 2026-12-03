import { Hono } from 'hono'
import {
  getPartnersHandler,
  postPartnersHandler,
  getPartnersIdHandler,
  putPartnersIdHandler,
  deletePartnersIdHandler,
} from '../routes'

export const partnersHandler = new Hono()
  .get(
    '/partners',
    getPartnersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/partners',
    postPartnersHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/partners/:id',
    getPartnersIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/partners/:id',
    putPartnersIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/partners/:id',
    deletePartnersIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
