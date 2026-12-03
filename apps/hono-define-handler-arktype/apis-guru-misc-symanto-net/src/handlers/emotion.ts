import { Hono } from 'hono'
import { postEmotionHandler } from '../routes'

export const emotionHandler = new Hono().post(
  '/emotion',
  postEmotionHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
)
