import { Hono } from 'hono'
import { postEkmanEmotionHandler } from '../routes'

export const ekmanEmotionHandler = new Hono().post(
  '/ekman-emotion',
  postEkmanEmotionHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
)
