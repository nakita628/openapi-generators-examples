import { Hono } from 'hono'
import { postSetlistenoireHandler } from '../routes'

export const setlistenoireHandler = new Hono().post(
  '/setlistenoire',
  postSetlistenoireHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
