import { Hono } from 'hono'
import { getProcessesHandler, getProcessesProcessIdHandler } from '../routes'

export const processesHandler = new Hono()
  .get(
    '/processes',
    getProcessesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/processes/:processId',
    getProcessesProcessIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
