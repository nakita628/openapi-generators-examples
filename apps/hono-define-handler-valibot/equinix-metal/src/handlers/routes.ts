import { Hono } from 'hono'
import {
  getRoutesIdHandler,
  putRoutesIdHandler,
  deleteRoutesIdHandler,
  getRoutesIdEventsHandler,
} from '../routes'

export const routesHandler = new Hono()
  .get(
    '/routes/:id',
    getRoutesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/routes/:id',
    putRoutesIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/routes/:id',
    deleteRoutesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/routes/:id/events',
    getRoutesIdEventsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
