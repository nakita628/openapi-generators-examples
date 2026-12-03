import { Hono } from 'hono'
import { postTopicsTopicHandler } from '../routes'

export const topicsHandler = new Hono().post(
  '/topics/:topic',
  postTopicsTopicHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
)
