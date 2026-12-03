import { Hono } from 'hono'
import { postGetLastBlockNumberHandler } from '../routes'

export const getLastBlockNumberHandler = new Hono().post(
  '/getLastBlockNumber',
  postGetLastBlockNumberHandler(async (c, { header }) => { throw new Error('Not implemented') }),
)
