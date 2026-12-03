import { Hono } from 'hono'
import { postListComponentsHandler } from '../routes'

export const listComponentsHandler = new Hono().post(
  '/ListComponents',
  postListComponentsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
