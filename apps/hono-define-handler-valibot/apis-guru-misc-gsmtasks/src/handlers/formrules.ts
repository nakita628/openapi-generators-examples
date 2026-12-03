import { Hono } from 'hono'
import {
  getFormrulesIndexHandler,
  postFormrulesIndexHandler,
  getFormrulesIdIndexHandler,
  putFormrulesIdIndexHandler,
  deleteFormrulesIdIndexHandler,
  patchFormrulesIdIndexHandler,
} from '../routes'

export const formrulesHandler = new Hono()
  .get(
    '/formrules/',
    getFormrulesIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/formrules/',
    postFormrulesIndexHandler(async (c, { query, form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/formrules/:id/',
    getFormrulesIdIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/formrules/:id/',
    putFormrulesIdIndexHandler(async (c, { param, query, form, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/formrules/:id/',
    deleteFormrulesIdIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/formrules/:id/',
    patchFormrulesIdIndexHandler(async (c, { param, query, form, json }) => { throw new Error('Not implemented') }),
  )
