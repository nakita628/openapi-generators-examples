import { Hono } from 'hono'
import { getConvertcurrencyHandler } from '../routes'

export const convertcurrencyHandler = new Hono().get(
  '/convertcurrency',
  getConvertcurrencyHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
