import { Hono } from 'hono'
import { postListSourceServerActionsHandler } from '../routes'

export const listSourceServerActionsHandler = new Hono().post(
  '/ListSourceServerActions',
  postListSourceServerActionsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
