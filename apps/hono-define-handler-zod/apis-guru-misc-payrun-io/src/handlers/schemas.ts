import { Hono } from 'hono'
import { getSchemasHandler, getSchemasDtoDataTypeHandler } from '../routes'

export const schemasHandler = new Hono()
  .get(
    '/Schemas',
    getSchemasHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Schemas/:DtoDataType',
    getSchemasDtoDataTypeHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
