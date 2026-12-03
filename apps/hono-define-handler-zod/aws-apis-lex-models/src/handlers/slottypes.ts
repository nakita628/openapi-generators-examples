import { Hono } from 'hono'
import {
  postSlottypesNameVersionsHandler,
  deleteSlottypesNameHandler,
  deleteSlottypesNameVersionVersionHandler,
  getSlottypesNameVersionsVersionHandler,
  getSlottypesNameVersionsIndexHandler,
  getSlottypesIndexHandler,
  putSlottypesNameVersionsLATESTHandler,
} from '../routes'

export const slottypesHandler = new Hono()
  .post(
    '/slottypes/:name/versions',
    postSlottypesNameVersionsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/slottypes/:name',
    deleteSlottypesNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/slottypes/:name/version/:version',
    deleteSlottypesNameVersionVersionHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/slottypes/:name/versions/:version',
    getSlottypesNameVersionsVersionHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/slottypes/:name/versions/',
    getSlottypesNameVersionsIndexHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/slottypes/',
    getSlottypesIndexHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/slottypes/:name/versions/$LATEST',
    putSlottypesNameVersionsLATESTHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
