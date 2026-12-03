import { Hono } from 'hono'
import { postListEventTypesHandler } from '../routes'

export const listEventTypesHandler = new Hono().post(
  '/listEventTypes',
  postListEventTypesHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
