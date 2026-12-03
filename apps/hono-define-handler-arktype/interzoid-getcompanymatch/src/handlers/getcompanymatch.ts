import { Hono } from 'hono'
import { getGetcompanymatchHandler } from '../routes'

export const getcompanymatchHandler = new Hono().get(
  '/getcompanymatch',
  getGetcompanymatchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
