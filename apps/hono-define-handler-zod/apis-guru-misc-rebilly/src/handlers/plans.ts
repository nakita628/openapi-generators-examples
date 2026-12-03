import { Hono } from 'hono'
import {
  getPlansHandler,
  postPlansHandler,
  getPlansIdHandler,
  putPlansIdHandler,
  deletePlansIdHandler,
} from '../routes'

export const plansHandler = new Hono()
  .get(
    '/plans',
    getPlansHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/plans',
    postPlansHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/plans/:id',
    getPlansIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/plans/:id',
    putPlansIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/plans/:id',
    deletePlansIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
