import { Hono } from 'hono'
import {
  getMappingsHandler,
  postMappingsHandler,
  getMappingsMappingIdHandler,
  putMappingsMappingIdHandler,
  deleteMappingsMappingIdHandler,
  getMappingsFieldsHandler,
} from '../routes'

export const mappingsHandler = new Hono()
  .get(
    '/mappings',
    getMappingsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/mappings',
    postMappingsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mappings/:mappingId',
    getMappingsMappingIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/mappings/:mappingId',
    putMappingsMappingIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/mappings/:mappingId',
    deleteMappingsMappingIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mappings/fields',
    getMappingsFieldsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
