import { Hono } from 'hono'
import {
  getPlaceHandler,
  getPlaceAddressStreetsPostcodeHandler,
  getPlaceMetaCategoriesHandler,
  getPlaceMetaPlaceTypesHandler,
  getPlaceSearchHandler,
  getPlaceTypeTypesHandler,
  getPlaceIdHandler,
  getPlaceTypeAtLatLonHandler,
  getPlaceTypeOverlayZLatLonWidthHeightHandler,
} from '../routes'

export const placeHandler = new Hono()
  .get(
    '/Place',
    getPlaceHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Place/Address/Streets/:Postcode',
    getPlaceAddressStreetsPostcodeHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Place/Meta/Categories',
    getPlaceMetaCategoriesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Place/Meta/PlaceTypes',
    getPlaceMetaPlaceTypesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Place/Search',
    getPlaceSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Place/Type/:types',
    getPlaceTypeTypesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Place/:id',
    getPlaceIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Place/:type/At/:Lat/:Lon',
    getPlaceTypeAtLatLonHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Place/:type/overlay/:z/:Lat/:Lon/:width/:height',
    getPlaceTypeOverlayZLatLonWidthHeightHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
