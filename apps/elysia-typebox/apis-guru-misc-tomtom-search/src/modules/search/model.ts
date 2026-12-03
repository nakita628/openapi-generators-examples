import { t, type UnwrapSchema } from 'elysia'

export const SearchModel = {
  getSearchByVersionNumberAdditionalDataByExtParams: t.Object({
    versionNumber: t
      .Transform(t.Union([t.Literal('2'), t.Literal(2)]))
      .Decode((v): 2 => (typeof v === 'string' ? JSON.parse(v) : v))
      .Encode((v) => v),
    ext: t.Literal('json'),
  }),
  getSearchByVersionNumberAdditionalDataByExtQuery: t.Object({
    geometries: t.String(),
    geometriesZoom: t.Optional(
      t
        .Transform(
          t.Union([
            t.Union([
              t.Literal('0'),
              t.Literal('1'),
              t.Literal('2'),
              t.Literal('3'),
              t.Literal('4'),
              t.Literal('5'),
              t.Literal('6'),
              t.Literal('7'),
              t.Literal('8'),
              t.Literal('9'),
              t.Literal('10'),
              t.Literal('11'),
              t.Literal('12'),
              t.Literal('13'),
              t.Literal('14'),
              t.Literal('15'),
              t.Literal('16'),
              t.Literal('17'),
              t.Literal('18'),
              t.Literal('19'),
              t.Literal('20'),
              t.Literal('21'),
              t.Literal('22'),
            ]),
            t.UnionEnum(
              [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22],
              { default: undefined },
            ),
          ]),
        )
        .Decode(
          (
            v,
          ):
            | 0
            | 1
            | 2
            | 3
            | 4
            | 5
            | 6
            | 7
            | 8
            | 9
            | 10
            | 11
            | 12
            | 13
            | 14
            | 15
            | 16
            | 17
            | 18
            | 19
            | 20
            | 21
            | 22 => (typeof v === 'string' ? JSON.parse(v) : v),
        )
        .Encode((v) => v),
    ),
  }),
  getSearchByVersionNumberGeometryFilterByExtParams: t.Object({
    versionNumber: t
      .Transform(t.Union([t.Literal('2'), t.Literal(2)]))
      .Decode((v): 2 => (typeof v === 'string' ? JSON.parse(v) : v))
      .Encode((v) => v),
    ext: t.UnionEnum(['json', 'jsonp', 'js', 'xml'], { default: undefined }),
  }),
  getSearchByVersionNumberGeometryFilterByExtQuery: t.Object({
    geometryList: t.String(),
    poiList: t.String(),
  }),
  postSearchByVersionNumberGeometryFilterByExtParams: t.Object({
    versionNumber: t
      .Transform(t.Union([t.Literal('2'), t.Literal(2)]))
      .Decode((v): 2 => (typeof v === 'string' ? JSON.parse(v) : v))
      .Encode((v) => v),
    ext: t.UnionEnum(['json', 'jsonp', 'js', 'xml'], { default: undefined }),
  }),
  postSearchByVersionNumberGeometryFilterByExtBody: t.Object(
    {
      geometryList: t.Optional(
        t.Array(
          t.Object({
            position: t.Optional(t.String()),
            radius: t.Optional(t.Integer({ maximum: 9007199254740991 })),
            type: t.Optional(t.String()),
            vertices: t.Optional(t.Array(t.String())),
          }),
        ),
      ),
      poiList: t.Optional(
        t.Array(
          t.Object({
            address: t.Optional(t.Object({ freeformAddress: t.Optional(t.String()) })),
            poi: t.Optional(t.Object({ name: t.Optional(t.String()) })),
            position: t.Optional(
              t.Object({
                lat: t.Optional(t.Number({ format: 'float' })),
                lon: t.Optional(t.Number({ format: 'float' })),
              }),
            ),
          }),
        ),
      ),
    },
    {
      example: {
        geometryList: [
          { position: '40.80558,-73.96548', radius: 100, type: 'CIRCLE' },
          {
            type: 'POLYGON',
            vertices: [
              '37.7524152343544,-122.43576049804686',
              '37.70660472542312,-122.43301391601562',
              '37.712059855877314,-122.36434936523438',
              '37.75350561243041,-122.37396240234374',
            ],
          },
        ],
        poiList: [
          {
            address: { freeformAddress: '2880 Broadway, New York, NY 10025' },
            poi: { name: "S Restaurant Tom's" },
            position: { lat: 40.80558, lon: -73.96548 },
          },
        ],
      },
    },
  ),
  getSearchByVersionNumberNearbySearchByExtParams: t.Object({
    versionNumber: t
      .Transform(t.Union([t.Literal('2'), t.Literal(2)]))
      .Decode((v): 2 => (typeof v === 'string' ? JSON.parse(v) : v))
      .Encode((v) => v),
    ext: t.UnionEnum(['json', 'jsonp', 'js', 'xml'], { default: undefined }),
  }),
  getSearchByVersionNumberNearbySearchByExtQuery: t.Object({
    lat: t.Number({ format: 'float' }),
    lon: t.Number({ format: 'float' }),
    limit: t.Optional(t.Integer({ maximum: 100, default: 10 })),
    ofs: t.Optional(t.Integer({ maximum: 1900, default: 0 })),
    countrySet: t.Optional(t.String()),
    radius: t.Optional(t.Integer({ maximum: 50000, default: 10000 })),
    topLeft: t.Optional(t.String()),
    btmRight: t.Optional(t.String()),
    language: t.Optional(t.String()),
    extendedPostalCodesFor: t.Optional(t.String()),
    minFuzzyLevel: t.Optional(t.Integer({ minimum: 1, maximum: 4, default: 1 })),
    maxFuzzyLevel: t.Optional(t.Integer({ minimum: 1, maximum: 4, default: 2 })),
    idxSet: t.Optional(t.String()),
    view: t.Optional(t.UnionEnum(['Unified', 'IN', 'PK', 'IL', 'MA'], { default: 'Unified' })),
  }),
  getSearchByVersionNumberStructuredGeocodeByExtParams: t.Object({
    versionNumber: t
      .Transform(t.Union([t.Literal('2'), t.Literal(2)]))
      .Decode((v): 2 => (typeof v === 'string' ? JSON.parse(v) : v))
      .Encode((v) => v),
    ext: t.UnionEnum(['json', 'jsonp', 'js', 'xml'], { default: undefined }),
  }),
  getSearchByVersionNumberStructuredGeocodeByExtQuery: t.Object({
    countryCode: t.String(),
    limit: t.Optional(t.Integer({ maximum: 100, default: 10 })),
    ofs: t.Optional(t.Integer({ maximum: 1900, default: 0 })),
    streetNumber: t.Optional(t.String()),
    streetName: t.Optional(t.String()),
    crossStreet: t.Optional(t.String()),
    municipality: t.Optional(t.String()),
    municipalitySubdivision: t.Optional(t.String()),
    countryTertiarySubdivision: t.Optional(t.String()),
    countrySecondarySubdivision: t.Optional(t.String()),
    countrySubdivision: t.Optional(t.String()),
    postalCode: t.Optional(t.String()),
    language: t.Optional(t.String()),
    extendedPostalCodesFor: t.Optional(t.String()),
  }),
} as const

export type SearchModel = { [k in keyof typeof SearchModel]: UnwrapSchema<(typeof SearchModel)[k]> }
