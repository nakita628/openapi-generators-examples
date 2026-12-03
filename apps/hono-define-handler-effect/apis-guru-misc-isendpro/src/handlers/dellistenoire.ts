import { Hono } from 'hono'
import { postDellistenoireHandler } from '../routes'

export const dellistenoireHandler = new Hono().post(
  '/dellistenoire',
  postDellistenoireHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
