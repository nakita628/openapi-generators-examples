import { Hono } from 'hono'
import { getUserDictHandler } from '../routes'

export const userDictHandler = new Hono().get(
  '/user_dict',
  getUserDictHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
