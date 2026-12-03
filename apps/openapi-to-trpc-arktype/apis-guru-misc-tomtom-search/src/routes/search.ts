import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const searchRouter = t.router({
  getSearchVersionNumberAdditionalDataExt: t.procedure
    .input(
      type({
        versionNumber: '2',
        ext: "'json'",
        geometries: 'string',
        'geometriesZoom?': type.enumerated(
          0,
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          12,
          13,
          14,
          15,
          16,
          17,
          18,
          19,
          20,
          21,
          22,
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSearchVersionNumberCSCategoryExt: t.procedure
    .input(
      type({
        versionNumber: '2',
        category: 'string',
        ext: "'json' | 'jsonp' | 'js' | 'xml'",
        'typeahead?': 'boolean',
        'limit?': 'number.integer <= 100',
        'ofs?': 'number.integer <= 1900',
        'countrySet?': 'string',
        'lat?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        'lon?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        'radius?': 'number.integer',
        'topLeft?': 'string',
        'btmRight?': 'string',
        'language?': 'string',
        'idxSet?': 'string',
        'view?': "'Unified' | 'IN' | 'PK' | 'IL' | 'MA'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSearchVersionNumberCategorySearchQueryExt: t.procedure
    .input(
      type({
        versionNumber: '2',
        query: 'string',
        ext: "'json' | 'jsonp' | 'js' | 'xml'",
        'typeahead?': 'boolean',
        'limit?': 'number.integer <= 100',
        'ofs?': 'number.integer <= 1900',
        'countrySet?': 'string',
        'lat?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        'lon?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        'radius?': 'number.integer',
        'topLeft?': 'string',
        'btmRight?': 'string',
        'language?': 'string',
        'extendedPostalCodesFor?': 'string',
        'view?': "'Unified' | 'IN' | 'PK' | 'IL' | 'MA'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSearchVersionNumberGeocodeQueryExt: t.procedure
    .input(
      type({
        versionNumber: '2',
        query: 'string',
        ext: "'json' | 'jsonp' | 'js' | 'xml'",
        'storeResult?': 'boolean',
        'typeahead?': 'boolean',
        'limit?': 'number.integer <= 100',
        'ofs?': 'number.integer <= 1900',
        'countrySet?': 'string',
        'lat?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        'lon?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        'radius?': 'number.integer',
        'topLeft?': 'string',
        'btmRight?': 'string',
        'language?': 'string',
        'extendedPostalCodesFor?': 'string',
        'view?': "'Unified' | 'IN' | 'PK' | 'IL' | 'MA'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSearchVersionNumberGeometryFilterExt: t.procedure
    .input(
      type({
        versionNumber: '2',
        ext: "'json' | 'jsonp' | 'js' | 'xml'",
        geometryList: 'string',
        poiList: 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSearchVersionNumberGeometryFilterExt: t.procedure
    .input(
      type({
        versionNumber: '2',
        ext: "'json' | 'jsonp' | 'js' | 'xml'",
        'geometryList?': type(
          type({
            'position?': 'string',
            'radius?': 'number.integer',
            'type?': 'string',
            'vertices?': 'string[]',
          }),
        ).array(),
        'poiList?': type(
          type({
            'address?': type({ 'freeformAddress?': 'string' }),
            'poi?': type({ 'name?': 'string' }),
            'position?': type({
              'lat?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
              'lon?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
            }),
          }),
        ).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSearchVersionNumberGeometrySearchQueryExt: t.procedure
    .input(
      type({
        versionNumber: '2',
        query: 'string',
        ext: "'json' | 'jsonp' | 'js' | 'xml'",
        'geometryList?': 'string',
        'limit?': 'number.integer <= 100',
        'language?': 'string',
        'extendedPostalCodesFor?': 'string',
        'idxSet?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSearchVersionNumberGeometrySearchQueryExt: t.procedure
    .input(
      type({
        versionNumber: '2',
        query: 'string',
        ext: "'json' | 'jsonp' | 'js' | 'xml'",
        'limit?': 'number.integer <= 100',
        'language?': 'string',
        'extendedPostalCodesFor?': 'string',
        'idxSet?': 'string',
        'geometryList?': type(
          type({
            'position?': 'string',
            'radius?': 'number.integer',
            'type?': 'string',
            'vertices?': 'string[]',
          }),
        ).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSearchVersionNumberNearbySearchExt: t.procedure
    .input(
      type({
        versionNumber: '2',
        ext: "'json' | 'jsonp' | 'js' | 'xml'",
        lat: type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        lon: type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        'limit?': 'number.integer <= 100',
        'ofs?': 'number.integer <= 1900',
        'countrySet?': 'string',
        'radius?': 'number.integer <= 50000',
        'topLeft?': 'string',
        'btmRight?': 'string',
        'language?': 'string',
        'extendedPostalCodesFor?': 'string',
        'minFuzzyLevel?': 'number.integer >= 1 & number.integer <= 4',
        'maxFuzzyLevel?': 'number.integer >= 1 & number.integer <= 4',
        'idxSet?': 'string',
        'view?': "'Unified' | 'IN' | 'PK' | 'IL' | 'MA'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSearchVersionNumberPoiSearchQueryExt: t.procedure
    .input(
      type({
        versionNumber: '2',
        query: 'string',
        ext: "'json' | 'jsonp' | 'js' | 'xml'",
        'typeahead?': 'boolean',
        'limit?': 'number.integer <= 100',
        'ofs?': 'number.integer <= 1900',
        'countrySet?': 'string',
        'lat?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        'lon?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        'radius?': 'number.integer',
        'topLeft?': 'string',
        'btmRight?': 'string',
        'language?': 'string',
        'extendedPostalCodesFor?': 'string',
        'view?': "'Unified' | 'IN' | 'PK' | 'IL' | 'MA'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSearchVersionNumberReverseGeocodeCrossStreetPositionExt: t.procedure
    .input(
      type({
        versionNumber: '2',
        position: 'string',
        ext: "'json' | 'jsonp' | 'js' | 'xml'",
        'limit?': 'number.integer >= 0 & number.integer <= 100',
        'spatialKeys?': 'boolean',
        'heading?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        'radius?': 'number.integer',
        'language?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSearchVersionNumberReverseGeocodePositionExt: t.procedure
    .input(
      type({
        versionNumber: '2',
        position: 'string',
        ext: "'json' | 'jsonp' | 'js' | 'xml'",
        'spatialKeys?': 'boolean',
        'returnSpeedLimit?': 'boolean',
        'heading?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        'radius?': 'number.integer',
        'number?': 'string',
        'returnRoadUse?': 'boolean',
        'roadUse?': 'string',
        'callback?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSearchVersionNumberRoutedFilterPositionHeadingExt: t.procedure
    .input(
      type({
        versionNumber: '2',
        position: 'string',
        heading: type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        ext: "'json' | 'jsonp' | 'js' | 'xml'",
        poiList: 'string',
        'routingTimeout?': 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSearchVersionNumberRoutedFilterPositionHeadingExt: t.procedure
    .input(
      type({
        versionNumber: '2',
        position: 'string',
        heading: type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        ext: "'json' | 'jsonp' | 'js' | 'xml'",
        'routingTimeout?': 'number.integer',
        'poiList?': type(
          type({
            'address?': type({ 'freeformAddress?': 'string' }),
            'poi?': type({ 'name?': 'string' }),
            'position?': type({
              'lat?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
              'lon?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
            }),
          }),
        ).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSearchVersionNumberRoutedSearchQueryPositionHeadingExt: t.procedure
    .input(
      type({
        versionNumber: '2',
        query: 'string',
        position: 'string',
        heading: type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        ext: "'json' | 'jsonp' | 'js' | 'xml'",
        'typeahead?': 'boolean',
        'limit?': 'number.integer <= 100',
        'multiplier?': 'number.integer',
        'routingTimeout?': 'number.integer',
        'language?': 'string',
        'extendedPostalCodesFor?': 'string',
        'idxSet?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSearchVersionNumberSQueryExt: t.procedure
    .input(
      type({
        versionNumber: '2',
        query: 'string',
        ext: "'json' | 'jsonp' | 'js' | 'xml'",
        'typeahead?': 'boolean',
        'limit?': 'number.integer <= 100',
        'ofs?': 'number.integer <= 1900',
        'countrySet?': 'string',
        'lat?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        'lon?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        'radius?': 'number.integer',
        'topLeft?': 'string',
        'btmRight?': 'string',
        'language?': 'string',
        'idxSet?': 'string',
        'view?': "'Unified' | 'IN' | 'PK' | 'IL' | 'MA'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSearchVersionNumberSearchQueryExt: t.procedure
    .input(
      type({
        versionNumber: '2',
        query: 'string',
        ext: "'json' | 'jsonp' | 'js' | 'xml'",
        'typeahead?': 'boolean',
        'limit?': 'number.integer <= 100',
        'ofs?': 'number.integer <= 1900',
        'countrySet?': 'string',
        'lat?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        'lon?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        'radius?': 'number.integer',
        'topLeft?': 'string',
        'btmRight?': 'string',
        'language?': 'string',
        'extendedPostalCodesFor?': 'string',
        'minFuzzyLevel?': 'number.integer >= 1 & number.integer <= 4',
        'maxFuzzyLevel?': 'number.integer >= 1 & number.integer <= 4',
        'idxSet?': 'string',
        'view?': "'Unified' | 'IN' | 'PK' | 'IL' | 'MA'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSearchVersionNumberSearchAlongRouteQueryExt: t.procedure
    .input(
      type({
        versionNumber: '2',
        query: 'string',
        ext: "'json' | 'jsonp' | 'js' | 'xml'",
        maxDetourTime: 'number.integer <= 3600',
        'limit?': 'number.integer <= 100',
        'route?': type({
          'points?': type(
            type({
              'lat?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
              'lon?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
            }),
          ).array(),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSearchVersionNumberStructuredGeocodeExt: t.procedure
    .input(
      type({
        versionNumber: '2',
        ext: "'json' | 'jsonp' | 'js' | 'xml'",
        countryCode: 'string',
        'limit?': 'number.integer <= 100',
        'ofs?': 'number.integer <= 1900',
        'streetNumber?': 'string',
        'streetName?': 'string',
        'crossStreet?': 'string',
        'municipality?': 'string',
        'municipalitySubdivision?': 'string',
        'countryTertiarySubdivision?': 'string',
        'countrySecondarySubdivision?': 'string',
        'countrySubdivision?': 'string',
        'postalCode?': 'string',
        'language?': 'string',
        'extendedPostalCodesFor?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
