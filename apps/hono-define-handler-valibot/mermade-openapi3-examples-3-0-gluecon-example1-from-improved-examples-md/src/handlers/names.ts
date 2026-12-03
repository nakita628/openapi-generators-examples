import { Hono } from 'hono'
import { getNamesHandler } from '../routes'

export const namesHandler = new Hono().get(
  '/names',
  getNamesHandler(async (c) => { throw new Error('Not implemented') }),
)
