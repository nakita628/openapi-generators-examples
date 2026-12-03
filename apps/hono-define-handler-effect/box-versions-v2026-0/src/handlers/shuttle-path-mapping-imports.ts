import { Hono } from 'hono'
import { postShuttlePathMappingImportsHandler } from '../routes'

export const shuttlePathMappingImportsHandler = new Hono().post(
  '/shuttle_path_mapping_imports',
  postShuttlePathMappingImportsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
