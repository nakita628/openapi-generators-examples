import { Hono } from 'hono'
import { postMappingHandler, getMappingValuesKeyHandler } from '../routes'

export const mappingHandler = new Hono()
  .post(
    '/mapping',
    postMappingHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mapping/values/:key',
    getMappingValuesKeyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
