import { Hono } from 'hono'
import { getIpTxtHandler } from '../routes'

export const ipTxtHandler = new Hono().get(
  '/ip.txt',
  getIpTxtHandler(async (c) => { throw new Error('Not implemented') }),
)
