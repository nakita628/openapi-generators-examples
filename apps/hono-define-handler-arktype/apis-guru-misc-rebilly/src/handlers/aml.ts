import { Hono } from 'hono'
import { getAmlHandler } from '../routes'

export const amlHandler = new Hono().get(
  '/aml',
  getAmlHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
