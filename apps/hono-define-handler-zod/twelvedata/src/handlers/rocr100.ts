import { Hono } from 'hono'
import { getRocr100Handler } from '../routes'

export const rocr100Handler = new Hono().get(
  '/rocr100',
  getRocr100Handler(async (c, { query }) => { throw new Error('Not implemented') }),
)
