import { Hono } from 'hono'
import {
  getImagesChildObjectsIdHandler,
  getImagesDetailsIdHandler,
  putImagesGetImageIdHandler,
  getImagesOpenOfficeXmlIdHandler,
  putImagesOpenOfficeXmlIdHandler,
  getImagesSvgIdHandler,
  getImagesIdHandler,
} from '../routes'

export const imagesHandler = new Hono()
  .get(
    '/Images/ChildObjects/:id',
    getImagesChildObjectsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Images/Details/:id',
    getImagesDetailsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/Images/GetImage/:Id',
    putImagesGetImageIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Images/OpenOfficeXml/:id',
    getImagesOpenOfficeXmlIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/Images/OpenOfficeXml/:id',
    putImagesOpenOfficeXmlIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Images/Svg/:id',
    getImagesSvgIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Images/:id',
    getImagesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
