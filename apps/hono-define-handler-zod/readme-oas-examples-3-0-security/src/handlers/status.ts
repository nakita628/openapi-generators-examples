import { Hono } from 'hono'
import { postStatus401Handler } from '../routes'

export const statusHandler = new Hono().post(
  '/status/401',
  postStatus401Handler(async (c) => { throw new Error('Not implemented') }),
)
