import { Hono } from 'hono'
import {
  getShuttlePathMappingsHandler,
  postShuttlePathMappingsHandler,
  getShuttlePathMappingsShuttlePathMappingIdHandler,
  putShuttlePathMappingsShuttlePathMappingIdHandler,
  deleteShuttlePathMappingsShuttlePathMappingIdHandler,
} from '../routes'

export const shuttlePathMappingsHandler = new Hono()
  .get(
    '/shuttle_path_mappings',
    getShuttlePathMappingsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/shuttle_path_mappings',
    postShuttlePathMappingsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/shuttle_path_mappings/:shuttle_path_mapping_id',
    getShuttlePathMappingsShuttlePathMappingIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/shuttle_path_mappings/:shuttle_path_mapping_id',
    putShuttlePathMappingsShuttlePathMappingIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/shuttle_path_mappings/:shuttle_path_mapping_id',
    deleteShuttlePathMappingsShuttlePathMappingIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
