import { Hono } from 'hono'
import { postUserTopicsHandler } from '../routes'

export const userTopicsHandler = new Hono().post(
  '/user_topics',
  postUserTopicsHandler(async (c, { form }) => { throw new Error('Not implemented') }),
)
