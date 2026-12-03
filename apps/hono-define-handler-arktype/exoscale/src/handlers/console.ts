import { Hono } from 'hono'
import { getConsoleIdHandler } from '../routes'

export const consoleHandler = new Hono().get(
  '/console/:id',
  getConsoleIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
)
