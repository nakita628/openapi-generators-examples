import { Hono } from 'hono'
import {
  getFunctionsHandler,
  postFunctionsHandler,
  getFunctionsNameHandler,
  deleteFunctionsNameHandler,
  patchFunctionsNameHandler,
} from '../routes'

export const functionsHandler = new Hono()
  .get(
    '/functions',
    getFunctionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/functions',
    postFunctionsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/functions/:name',
    getFunctionsNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/functions/:name',
    deleteFunctionsNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/functions/:name',
    patchFunctionsNameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
