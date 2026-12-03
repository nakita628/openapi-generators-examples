import { Hono } from 'hono'
import { getDbaasServiceHandler, deleteDbaasServiceNameHandler } from '../routes'

export const dbaasServiceHandler = new Hono()
  .get(
    '/dbaas-service',
    getDbaasServiceHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/dbaas-service/:name',
    deleteDbaasServiceNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
