import { Hono } from 'hono'
import {
  getSlidesChildObjectsIdHandler,
  getSlidesColorMapsIdHandler,
  getSlidesDetailsIdHandler,
  getSlidesGraphicTypesHandler,
  getSlidesGraphicTypesTypeIdTypeIdHandler,
  getSlidesGraphicTypesIdHandler,
  getSlidesGraphicsIdHandler,
  getSlidesGroupElementTypesHandler,
  getSlidesGroupElementTypesTypeIdTypeIdHandler,
  getSlidesGroupElementTypesIdHandler,
  getSlidesGroupElementsIdHandler,
  getSlidesOpenOfficeXmlIdHandler,
  putSlidesOpenOfficeXmlIdHandler,
  getSlidesSlideMastersIdHandler,
  getSlidesSvgIdHandler,
  getSlidesIdHandler,
} from '../routes'

export const slidesHandler = new Hono()
  .get(
    '/Slides/ChildObjects/:id',
    getSlidesChildObjectsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Slides/ColorMaps/:id',
    getSlidesColorMapsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Slides/Details/:id',
    getSlidesDetailsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Slides/GraphicTypes',
    getSlidesGraphicTypesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Slides/GraphicTypes/TypeId/:type_id',
    getSlidesGraphicTypesTypeIdTypeIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Slides/GraphicTypes/:id',
    getSlidesGraphicTypesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Slides/Graphics/:id',
    getSlidesGraphicsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Slides/GroupElementTypes',
    getSlidesGroupElementTypesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Slides/GroupElementTypes/TypeId/:type_id',
    getSlidesGroupElementTypesTypeIdTypeIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Slides/GroupElementTypes/:id',
    getSlidesGroupElementTypesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Slides/GroupElements/:id',
    getSlidesGroupElementsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Slides/OpenOfficeXml/:id',
    getSlidesOpenOfficeXmlIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/Slides/OpenOfficeXml/:id',
    putSlidesOpenOfficeXmlIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Slides/SlideMasters/:id',
    getSlidesSlideMastersIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Slides/Svg/:id',
    getSlidesSvgIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Slides/:id',
    getSlidesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
