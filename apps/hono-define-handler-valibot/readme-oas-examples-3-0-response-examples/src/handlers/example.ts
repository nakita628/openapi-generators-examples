import { Hono } from 'hono'
import { getExampleHandler } from '../routes'

export const exampleHandler = new Hono().get(
  '/example',
  getExampleHandler(async (c) => { throw new Error('Not implemented') }),
)
