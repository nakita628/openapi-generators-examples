import { Hono } from 'hono'
import {
  postMapsV0MapsHandler,
  getMapsV0MapsMapNameHandler,
  deleteMapsV0MapsMapNameHandler,
  patchMapsV0MapsMapNameHandler,
  getMapsV0MapsMapNameGlyphsFontStackFontUnicodeRangeHandler,
  getMapsV0MapsMapNameSpritesFileNameHandler,
  getMapsV0MapsMapNameStyleDescriptorHandler,
  getMapsV0MapsMapNameTilesZXYHandler,
  postMapsV0ListMapsHandler,
} from '../routes'

export const mapsHandler = new Hono()
  .post(
    '/maps/v0/maps',
    postMapsV0MapsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/maps/v0/maps/:MapName',
    getMapsV0MapsMapNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/maps/v0/maps/:MapName',
    deleteMapsV0MapsMapNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/maps/v0/maps/:MapName',
    patchMapsV0MapsMapNameHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/maps/v0/maps/:MapName/glyphs/:FontStack/:FontUnicodeRange',
    getMapsV0MapsMapNameGlyphsFontStackFontUnicodeRangeHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/maps/v0/maps/:MapName/sprites/:FileName',
    getMapsV0MapsMapNameSpritesFileNameHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/maps/v0/maps/:MapName/style-descriptor',
    getMapsV0MapsMapNameStyleDescriptorHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/maps/v0/maps/:MapName/tiles/:Z/:X/:Y',
    getMapsV0MapsMapNameTilesZXYHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/maps/v0/list-maps',
    postMapsV0ListMapsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
