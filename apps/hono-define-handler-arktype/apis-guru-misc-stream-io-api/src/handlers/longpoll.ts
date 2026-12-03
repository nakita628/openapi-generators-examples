import { Hono } from 'hono'
import { getLongpollHandler } from '../routes'

export const longpollHandler = new Hono().get(
  '/longpoll',
  getLongpollHandler(async (c) => { throw new Error('Not implemented') }),
)
