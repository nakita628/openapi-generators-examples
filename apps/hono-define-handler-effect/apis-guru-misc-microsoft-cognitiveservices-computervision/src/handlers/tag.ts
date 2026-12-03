import { Hono } from 'hono'
import { postTagHandler } from '../routes'

export const tagHandler = new Hono().post(
  '/tag',
  postTagHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
)
