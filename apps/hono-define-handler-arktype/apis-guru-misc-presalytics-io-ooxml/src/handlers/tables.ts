import { Hono } from 'hono'
import {
  getTablesBordersIdHandler,
  getTablesCellsIdHandler,
  getTablesChildObjectsIdHandler,
  getTablesColumnsIdHandler,
  getTablesDetailsIdHandler,
  getTablesOpenOfficeXmlIdHandler,
  putTablesOpenOfficeXmlIdHandler,
  getTablesRowsIdHandler,
  getTablesSvgIdHandler,
  getTablesTableUpdateIdHandler,
  putTablesTableUpdateIdHandler,
  getTablesIdHandler,
} from '../routes'

export const tablesHandler = new Hono()
  .get(
    '/Tables/Borders/:id',
    getTablesBordersIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Tables/Cells/:id',
    getTablesCellsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Tables/ChildObjects/:id',
    getTablesChildObjectsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Tables/Columns/:id',
    getTablesColumnsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Tables/Details/:id',
    getTablesDetailsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Tables/OpenOfficeXml/:id',
    getTablesOpenOfficeXmlIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/Tables/OpenOfficeXml/:id',
    putTablesOpenOfficeXmlIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Tables/Rows/:id',
    getTablesRowsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Tables/Svg/:id',
    getTablesSvgIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Tables/TableUpdate/:id',
    getTablesTableUpdateIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/Tables/TableUpdate/:id',
    putTablesTableUpdateIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Tables/:id',
    getTablesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
