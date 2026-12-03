import { Hono } from 'hono'
import {
  getSearchVersionNumberAdditionalDataExtHandler,
  getSearchVersionNumberCSCategoryExtHandler,
  getSearchVersionNumberCategorySearchQueryExtHandler,
  getSearchVersionNumberGeocodeQueryExtHandler,
  getSearchVersionNumberGeometryFilterExtHandler,
  postSearchVersionNumberGeometryFilterExtHandler,
  getSearchVersionNumberGeometrySearchQueryExtHandler,
  postSearchVersionNumberGeometrySearchQueryExtHandler,
  getSearchVersionNumberNearbySearchExtHandler,
  getSearchVersionNumberPoiSearchQueryExtHandler,
  getSearchVersionNumberReverseGeocodeCrossStreetPositionExtHandler,
  getSearchVersionNumberReverseGeocodePositionExtHandler,
  getSearchVersionNumberRoutedFilterPositionHeadingExtHandler,
  postSearchVersionNumberRoutedFilterPositionHeadingExtHandler,
  getSearchVersionNumberRoutedSearchQueryPositionHeadingExtHandler,
  getSearchVersionNumberSQueryExtHandler,
  getSearchVersionNumberSearchQueryExtHandler,
  postSearchVersionNumberSearchAlongRouteQueryExtHandler,
  getSearchVersionNumberStructuredGeocodeExtHandler,
} from '../routes'

export const searchHandler = new Hono()
  .get(
    '/search/:versionNumber/additionalData.:ext',
    getSearchVersionNumberAdditionalDataExtHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/search/:versionNumber/cS/:category.:ext',
    getSearchVersionNumberCSCategoryExtHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/search/:versionNumber/categorySearch/:query.:ext',
    getSearchVersionNumberCategorySearchQueryExtHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/search/:versionNumber/geocode/:query.:ext',
    getSearchVersionNumberGeocodeQueryExtHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/search/:versionNumber/geometryFilter.:ext',
    getSearchVersionNumberGeometryFilterExtHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/search/:versionNumber/geometryFilter.:ext',
    postSearchVersionNumberGeometryFilterExtHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/search/:versionNumber/geometrySearch/:query.:ext',
    getSearchVersionNumberGeometrySearchQueryExtHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/search/:versionNumber/geometrySearch/:query.:ext',
    postSearchVersionNumberGeometrySearchQueryExtHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/search/:versionNumber/nearbySearch/.:ext',
    getSearchVersionNumberNearbySearchExtHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/search/:versionNumber/poiSearch/:query.:ext',
    getSearchVersionNumberPoiSearchQueryExtHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/search/:versionNumber/reverseGeocode/crossStreet/:position.:ext',
    getSearchVersionNumberReverseGeocodeCrossStreetPositionExtHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/search/:versionNumber/reverseGeocode/:position.:ext',
    getSearchVersionNumberReverseGeocodePositionExtHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/search/:versionNumber/routedFilter/:position/:heading.:ext',
    getSearchVersionNumberRoutedFilterPositionHeadingExtHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/search/:versionNumber/routedFilter/:position/:heading.:ext',
    postSearchVersionNumberRoutedFilterPositionHeadingExtHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/search/:versionNumber/routedSearch/:query/:position/:heading.:ext',
    getSearchVersionNumberRoutedSearchQueryPositionHeadingExtHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/search/:versionNumber/s/:query.:ext',
    getSearchVersionNumberSQueryExtHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/search/:versionNumber/search/:query.:ext',
    getSearchVersionNumberSearchQueryExtHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/search/:versionNumber/searchAlongRoute/:query.:ext',
    postSearchVersionNumberSearchAlongRouteQueryExtHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/search/:versionNumber/structuredGeocode.:ext',
    getSearchVersionNumberStructuredGeocodeExtHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
