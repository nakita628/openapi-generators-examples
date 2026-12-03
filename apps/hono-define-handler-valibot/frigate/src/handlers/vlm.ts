import { Hono } from 'hono'
import { getVlmMonitorHandler, postVlmMonitorHandler, deleteVlmMonitorHandler } from '../routes'

export const vlmHandler = new Hono()
  .get(
    '/vlm/monitor',
    getVlmMonitorHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/vlm/monitor',
    postVlmMonitorHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/vlm/monitor',
    deleteVlmMonitorHandler(async (c) => { throw new Error('Not implemented') }),
  )
