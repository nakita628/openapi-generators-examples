import { Hono } from 'hono'
import { getVarsHandler } from '../routes'

export const varsHandler = new Hono().get(
  '/vars',
  getVarsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
