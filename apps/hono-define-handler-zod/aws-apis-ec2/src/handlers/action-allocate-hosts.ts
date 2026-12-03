import { Hono } from 'hono'
import { getActionAllocateHostsHandler, postActionAllocateHostsHandler } from '../routes'

export const actionAllocateHostsHandler = new Hono()
  .get(
    '/#Action=AllocateHosts',
    getActionAllocateHostsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=AllocateHosts',
    postActionAllocateHostsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
