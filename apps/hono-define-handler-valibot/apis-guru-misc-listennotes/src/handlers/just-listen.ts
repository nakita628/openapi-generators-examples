import { Hono } from 'hono'
import { getJustListenHandler } from '../routes'

export const justListenHandler = new Hono().get(
  '/just_listen',
  getJustListenHandler(async (c, { header }) => { throw new Error('Not implemented') }),
)
