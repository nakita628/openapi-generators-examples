import { Hono } from 'hono'
import { getXmlHandler } from '../routes'

export const xmlHandler = new Hono().get(
  '/xml',
  getXmlHandler(async (c) => { throw new Error('Not implemented') }),
)
