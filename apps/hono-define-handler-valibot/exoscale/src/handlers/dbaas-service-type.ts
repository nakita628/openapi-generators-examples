import { Hono } from 'hono'
import { getDbaasServiceTypeHandler, getDbaasServiceTypeServiceTypeNameHandler } from '../routes'

export const dbaasServiceTypeHandler = new Hono()
  .get(
    '/dbaas-service-type',
    getDbaasServiceTypeHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/dbaas-service-type/:service-type-name',
    getDbaasServiceTypeServiceTypeNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
