import { Hono } from 'hono'
import {
  getEventrulesHandler,
  postEventrulesHandler,
  getEventrulesNameHandler,
  putEventrulesNameHandler,
  deleteEventrulesNameHandler,
  postEventrulesRunNameHandler,
} from '../routes'

export const eventrulesHandler = new Hono()
  .get(
    '/eventrules',
    getEventrulesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/eventrules',
    postEventrulesHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/eventrules/:name',
    getEventrulesNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/eventrules/:name',
    putEventrulesNameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/eventrules/:name',
    deleteEventrulesNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/eventrules/run/:name',
    postEventrulesRunNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
