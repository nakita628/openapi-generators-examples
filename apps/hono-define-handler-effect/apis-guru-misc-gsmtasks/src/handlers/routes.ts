import { Hono } from 'hono'
import {
  getRoutesIndexHandler,
  postRoutesIndexHandler,
  getRoutesIdIndexHandler,
  putRoutesIdIndexHandler,
  deleteRoutesIdIndexHandler,
  patchRoutesIdIndexHandler,
} from '../routes'

export const routesHandler = new Hono()
  .get(
    '/routes/',
    getRoutesIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/routes/',
    postRoutesIndexHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/routes/:id/',
    getRoutesIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/routes/:id/',
    putRoutesIdIndexHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/routes/:id/',
    deleteRoutesIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/routes/:id/',
    patchRoutesIdIndexHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
