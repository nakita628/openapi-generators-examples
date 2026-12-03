import { Hono } from 'hono'
import {
  getShapesChildObjectsIdHandler,
  getShapesDetailsIdHandler,
  getShapesOpenOfficeXmlIdHandler,
  putShapesOpenOfficeXmlIdHandler,
  getShapesSvgIdHandler,
  getShapesIdHandler,
} from '../routes'

export const shapesHandler = new Hono()
  .get(
    '/Shapes/ChildObjects/:id',
    getShapesChildObjectsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Shapes/Details/:id',
    getShapesDetailsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Shapes/OpenOfficeXml/:id',
    getShapesOpenOfficeXmlIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/Shapes/OpenOfficeXml/:id',
    putShapesOpenOfficeXmlIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Shapes/Svg/:id',
    getShapesSvgIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Shapes/:id',
    getShapesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
