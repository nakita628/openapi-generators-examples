import { Hono } from 'hono'
import { getConformanceHandler } from '../routes'

export const conformanceHandler = new Hono().get(
  '/conformance',
  getConformanceHandler(async (c) => { throw new Error('Not implemented') }),
)
