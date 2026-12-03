import { Hono } from 'hono'
import {
  getChangeEventsHandler,
  postChangeEventsHandler,
  getChangeEventsIdHandler,
  putChangeEventsIdHandler,
} from '../routes'

export const changeEventsHandler = new Hono()
  .get(
    '/change_events',
    getChangeEventsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/change_events',
    postChangeEventsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/change_events/:id',
    getChangeEventsIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/change_events/:id',
    putChangeEventsIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
