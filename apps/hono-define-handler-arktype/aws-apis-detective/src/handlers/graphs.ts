import { Hono } from 'hono'
import { postGraphsListHandler } from '../routes'

export const graphsHandler = new Hono().post(
  '/graphs/list',
  postGraphsListHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
