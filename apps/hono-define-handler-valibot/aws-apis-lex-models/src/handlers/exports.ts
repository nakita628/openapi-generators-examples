import { Hono } from 'hono'
import { getExportsNameVersionResourceTypeExportTypeHandler } from '../routes'

export const exportsHandler = new Hono().get(
  '/exports/#name&version&resourceType&exportType',
  getExportsNameVersionResourceTypeExportTypeHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
