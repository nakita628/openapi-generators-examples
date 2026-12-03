import { Hono } from 'hono'
import {
  getThemesBackgroundFillsIdHandler,
  getThemesChildObjectsIdHandler,
  getThemesColorsIdHandler,
  getThemesCustomColorsIdHandler,
  getThemesDetailsIdHandler,
  getThemesEffectMapIdHandler,
  getThemesFillsIdHandler,
  getThemesFontsIdHandler,
  getThemesIntensityHandler,
  getThemesIntensityTypeIdTypeIdHandler,
  getThemesIntensityIdHandler,
  getThemesLineMapIdHandler,
  getThemesOpenOfficeXmlIdHandler,
  putThemesOpenOfficeXmlIdHandler,
  getThemesSvgIdHandler,
  getThemesIdHandler,
} from '../routes'

export const themesHandler = new Hono()
  .get(
    '/Themes/BackgroundFills/:id',
    getThemesBackgroundFillsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Themes/ChildObjects/:id',
    getThemesChildObjectsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Themes/Colors/:id',
    getThemesColorsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Themes/CustomColors/:id',
    getThemesCustomColorsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Themes/Details/:id',
    getThemesDetailsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Themes/EffectMap/:id',
    getThemesEffectMapIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Themes/Fills/:id',
    getThemesFillsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Themes/Fonts/:id',
    getThemesFontsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Themes/Intensity',
    getThemesIntensityHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Themes/Intensity/TypeId/:type_id',
    getThemesIntensityTypeIdTypeIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Themes/Intensity/:id',
    getThemesIntensityIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Themes/LineMap/:id',
    getThemesLineMapIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Themes/OpenOfficeXml/:id',
    getThemesOpenOfficeXmlIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/Themes/OpenOfficeXml/:id',
    putThemesOpenOfficeXmlIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Themes/Svg/:id',
    getThemesSvgIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Themes/:id',
    getThemesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
