import { Hono } from 'hono'
import {
  getShapeTreesChildObjectsIdHandler,
  getShapeTreesDetailsIdHandler,
  getShapeTreesOpenOfficeXmlIdHandler,
  putShapeTreesOpenOfficeXmlIdHandler,
  getShapeTreesSvgIdHandler,
  getShapeTreesIdHandler,
} from '../routes'

export const shapeTreesHandler = new Hono()
  .get(
    '/ShapeTrees/ChildObjects/:id',
    getShapeTreesChildObjectsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ShapeTrees/Details/:id',
    getShapeTreesDetailsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ShapeTrees/OpenOfficeXml/:id',
    getShapeTreesOpenOfficeXmlIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/ShapeTrees/OpenOfficeXml/:id',
    putShapeTreesOpenOfficeXmlIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ShapeTrees/Svg/:id',
    getShapeTreesSvgIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ShapeTrees/:id',
    getShapeTreesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
