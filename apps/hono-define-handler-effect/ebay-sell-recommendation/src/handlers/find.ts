import { Hono } from 'hono'
import { postFindHandler } from '../routes'

export const findHandler = new Hono().post(
  '/find',
  postFindHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
