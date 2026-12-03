import { Hono } from 'hono'
import {
  getSmartArtsChildObjectsIdHandler,
  getSmartArtsDetailsIdHandler,
  getSmartArtsOpenOfficeXmlIdHandler,
  putSmartArtsOpenOfficeXmlIdHandler,
  getSmartArtsSvgIdHandler,
  getSmartArtsIdHandler,
} from '../routes'

export const smartArtsHandler = new Hono()
  .get(
    '/SmartArts/ChildObjects/:id',
    getSmartArtsChildObjectsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/SmartArts/Details/:id',
    getSmartArtsDetailsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/SmartArts/OpenOfficeXml/:id',
    getSmartArtsOpenOfficeXmlIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/SmartArts/OpenOfficeXml/:id',
    putSmartArtsOpenOfficeXmlIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/SmartArts/Svg/:id',
    getSmartArtsSvgIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/SmartArts/:id',
    getSmartArtsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
