import { Hono } from 'hono'
import { getTargetResourceTypesResourceTypeHandler, getTargetResourceTypesHandler } from '../routes'

export const targetResourceTypesHandler = new Hono()
  .get(
    '/targetResourceTypes/:resourceType',
    getTargetResourceTypesResourceTypeHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/targetResourceTypes',
    getTargetResourceTypesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
