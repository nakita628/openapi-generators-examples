import { Hono } from 'hono'
import { getCustomTypesHandler, getCustomTypesCustomTypeGidHandler } from '../routes'

export const customTypesHandler = new Hono()
  .get(
    '/custom_types',
    getCustomTypesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/custom_types/:custom_type_gid',
    getCustomTypesCustomTypeGidHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
