import { Hono } from 'hono'
import {
  getConnectionShapesChildObjectsIdHandler,
  getConnectionShapesDetailsIdHandler,
  getConnectionShapesOpenOfficeXmlIdHandler,
  putConnectionShapesOpenOfficeXmlIdHandler,
  getConnectionShapesSvgIdHandler,
  getConnectionShapesIdHandler,
} from '../routes'

export const connectionShapesHandler = new Hono()
  .get(
    '/ConnectionShapes/ChildObjects/:id',
    getConnectionShapesChildObjectsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ConnectionShapes/Details/:id',
    getConnectionShapesDetailsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ConnectionShapes/OpenOfficeXml/:id',
    getConnectionShapesOpenOfficeXmlIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/ConnectionShapes/OpenOfficeXml/:id',
    putConnectionShapesOpenOfficeXmlIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ConnectionShapes/Svg/:id',
    getConnectionShapesSvgIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ConnectionShapes/:id',
    getConnectionShapesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
