import { Hono } from 'hono'
import {
  getChanneltypesHandler,
  postChanneltypesHandler,
  getChanneltypesNameHandler,
  putChanneltypesNameHandler,
  deleteChanneltypesNameHandler,
} from '../routes'

export const channeltypesHandler = new Hono()
  .get(
    '/channeltypes',
    getChanneltypesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/channeltypes',
    postChanneltypesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/channeltypes/:name',
    getChanneltypesNameHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/channeltypes/:name',
    putChanneltypesNameHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/channeltypes/:name',
    deleteChanneltypesNameHandler(async (c) => { throw new Error('Not implemented') }),
  )
