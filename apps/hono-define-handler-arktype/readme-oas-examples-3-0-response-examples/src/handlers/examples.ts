import { Hono } from 'hono'
import { getExamplesHandler } from '../routes'

export const examplesHandler = new Hono().get(
  '/examples',
  getExamplesHandler(async (c) => { throw new Error('Not implemented') }),
)
