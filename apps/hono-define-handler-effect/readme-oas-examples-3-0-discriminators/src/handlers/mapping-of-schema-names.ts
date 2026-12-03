import { Hono } from 'hono'
import { patchMappingOfSchemaNamesHandler } from '../routes'

export const mappingOfSchemaNamesHandler = new Hono().patch(
  '/mapping-of-schema-names',
  patchMappingOfSchemaNamesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
