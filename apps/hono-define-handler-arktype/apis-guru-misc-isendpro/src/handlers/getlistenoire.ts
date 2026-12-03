import { Hono } from 'hono'
import { postGetlistenoireHandler } from '../routes'

export const getlistenoireHandler = new Hono().post(
  '/getlistenoire',
  postGetlistenoireHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
