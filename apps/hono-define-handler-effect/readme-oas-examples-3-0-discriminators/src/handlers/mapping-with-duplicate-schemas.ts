import { Hono } from 'hono'
import { patchMappingWithDuplicateSchemasHandler } from '../routes'

export const mappingWithDuplicateSchemasHandler = new Hono().patch(
  '/mapping-with-duplicate-schemas',
  patchMappingWithDuplicateSchemasHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
