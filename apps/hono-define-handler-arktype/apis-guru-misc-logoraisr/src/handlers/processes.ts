import { Hono } from 'hono'
import { getProcessesIndexHandler } from '../routes'

export const processesHandler = new Hono().get(
  '/processes/',
  getProcessesIndexHandler(async (c) => { throw new Error('Not implemented') }),
)
