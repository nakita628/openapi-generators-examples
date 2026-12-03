import { t, type UnwrapSchema } from 'elysia'

export const OccupantsModel = {
  getOccupantsAddressesByOutputFormatParams: t.Object({
    outputFormat: t.UnionEnum(['json', 'geojson', 'xhtml', 'kml', 'gml', 'csv', 'shpz'], {
      default: 'json',
    }),
  }),
  getOccupantsAddressesByOutputFormatQuery: t.Object({
    addressString: t.Optional(t.String()),
    tags: t.Optional(t.String()),
    locationDescriptor: t.Optional(
      t.UnionEnum(
        ['any', 'accessPoint', 'frontDoorPoint', 'parcelPoint', 'rooftopPoint', 'routingPoint'],
        { default: 'any' },
      ),
    ),
    maxResults: t.Optional(t.Integer({ maximum: 9007199254740991, default: 1 })),
    interpolation: t.Optional(t.UnionEnum(['adaptive', 'linear', 'none'], { default: 'adaptive' })),
    echo: t.Optional(t.Boolean({ default: false })),
    brief: t.Optional(t.Boolean({ default: false })),
    autoComplete: t.Optional(t.Boolean({ default: false })),
    setBack: t.Optional(t.Integer({ maximum: 9007199254740991, default: 0 })),
    outputSRS: t.Optional(
      t
        .Transform(
          t.Union([
            t.Union([
              t.Literal('4326'),
              t.Literal('4269'),
              t.Literal('3005'),
              t.Literal('26907'),
              t.Literal('26908'),
              t.Literal('26909'),
              t.Literal('26910'),
              t.Literal('26911'),
            ]),
            t.UnionEnum([4326, 4269, 3005, 26907, 26908, 26909, 26910, 26911], { default: 4326 }),
          ]),
        )
        .Decode((v): 4326 | 4269 | 3005 | 26907 | 26908 | 26909 | 26910 | 26911 =>
          typeof v === 'string' ? JSON.parse(v) : v,
        )
        .Encode((v) => v),
    ),
    minScore: t.Optional(t.Integer({ maximum: 9007199254740991, default: 1 })),
    matchPrecision: t.Optional(t.String({ default: 'OCCUPANT' })),
    matchPrecisionNot: t.Optional(t.String()),
    siteName: t.Optional(t.String()),
    unitDesignator: t.Optional(
      t.UnionEnum(
        [
          'APT',
          'BLDG',
          'BSMT',
          'FLR',
          'LOBBY',
          'LWR',
          'PAD',
          'PH',
          'REAR',
          'RM',
          'SIDE',
          'SITE',
          'SUITE',
          'TH',
          'UNIT',
          'UPPR',
        ],
        { default: undefined },
      ),
    ),
    unitNumber: t.Optional(t.String()),
    unitNumberSuffix: t.Optional(t.String()),
    civicNumber: t.Optional(t.String()),
    civicNumberSuffix: t.Optional(t.String()),
    streetName: t.Optional(t.String()),
    streetType: t.Optional(t.String()),
    streetDirection: t.Optional(
      t.UnionEnum(['N', 'S', 'E', 'W', 'O', 'NE', 'NO', 'NW', 'SE', 'SO', 'SW'], {
        default: undefined,
      }),
    ),
    streetQualifier: t.Optional(t.String()),
    localityName: t.Optional(t.String()),
    provinceCode: t.Optional(t.String({ default: 'BC' })),
    localities: t.Optional(t.String()),
    notLocalities: t.Optional(t.String()),
    bbox: t.Optional(t.String()),
    centre: t.Optional(t.String()),
    maxDistance: t.Optional(t.Number()),
    extrapolate: t.Optional(t.Boolean()),
    parcelPoint: t.Optional(t.String()),
  }),
  getOccupantsNearByOutputFormatParams: t.Object({
    outputFormat: t.UnionEnum(['json', 'geojson', 'xhtml', 'kml', 'gml', 'csv', 'shpz'], {
      default: 'json',
    }),
  }),
  getOccupantsNearByOutputFormatQuery: t.Object({
    point: t.String(),
    tags: t.Optional(t.String()),
    maxDistance: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    outputSRS: t.Optional(
      t
        .Transform(
          t.Union([
            t.Union([
              t.Literal('4326'),
              t.Literal('4269'),
              t.Literal('3005'),
              t.Literal('26907'),
              t.Literal('26908'),
              t.Literal('26909'),
              t.Literal('26910'),
              t.Literal('26911'),
            ]),
            t.UnionEnum([4326, 4269, 3005, 26907, 26908, 26909, 26910, 26911], { default: 4326 }),
          ]),
        )
        .Decode((v): 4326 | 4269 | 3005 | 26907 | 26908 | 26909 | 26910 | 26911 =>
          typeof v === 'string' ? JSON.parse(v) : v,
        )
        .Encode((v) => v),
    ),
    maxResults: t.Optional(t.Integer({ maximum: 9007199254740991, default: 1 })),
    locationDescriptor: t.Optional(
      t.UnionEnum(
        ['any', 'accessPoint', 'frontDoorPoint', 'parcelPoint', 'rooftopPoint', 'routingPoint'],
        { default: 'any' },
      ),
    ),
    brief: t.Optional(t.Boolean({ default: false })),
    setBack: t.Optional(t.Integer({ maximum: 9007199254740991, default: 0 })),
  }),
  getOccupantsNearestByOutputFormatParams: t.Object({
    outputFormat: t.UnionEnum(['json', 'geojson', 'xhtml', 'kml', 'gml', 'csv', 'shpz'], {
      default: 'json',
    }),
  }),
  getOccupantsNearestByOutputFormatQuery: t.Object({
    point: t.String(),
    maxDistance: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    tags: t.Optional(t.String()),
    outputSRS: t.Optional(
      t
        .Transform(
          t.Union([
            t.Union([
              t.Literal('4326'),
              t.Literal('4269'),
              t.Literal('3005'),
              t.Literal('26907'),
              t.Literal('26908'),
              t.Literal('26909'),
              t.Literal('26910'),
              t.Literal('26911'),
            ]),
            t.UnionEnum([4326, 4269, 3005, 26907, 26908, 26909, 26910, 26911], { default: 4326 }),
          ]),
        )
        .Decode((v): 4326 | 4269 | 3005 | 26907 | 26908 | 26909 | 26910 | 26911 =>
          typeof v === 'string' ? JSON.parse(v) : v,
        )
        .Encode((v) => v),
    ),
    locationDescriptor: t.Optional(
      t.UnionEnum(
        ['any', 'accessPoint', 'frontDoorPoint', 'parcelPoint', 'rooftopPoint', 'routingPoint'],
        { default: 'any' },
      ),
    ),
    brief: t.Optional(t.Boolean({ default: false })),
    setBack: t.Optional(t.Integer({ maximum: 9007199254740991, default: 0 })),
  }),
  getOccupantsWithinByOutputFormatParams: t.Object({
    outputFormat: t.UnionEnum(['json', 'geojson', 'xhtml', 'kml', 'gml', 'csv', 'shpz'], {
      default: 'json',
    }),
  }),
  getOccupantsWithinByOutputFormatQuery: t.Object({
    bbox: t.String(),
    tags: t.Optional(t.String()),
    outputSRS: t.Optional(
      t
        .Transform(
          t.Union([
            t.Union([
              t.Literal('4326'),
              t.Literal('4269'),
              t.Literal('3005'),
              t.Literal('26907'),
              t.Literal('26908'),
              t.Literal('26909'),
              t.Literal('26910'),
              t.Literal('26911'),
            ]),
            t.UnionEnum([4326, 4269, 3005, 26907, 26908, 26909, 26910, 26911], { default: 4326 }),
          ]),
        )
        .Decode((v): 4326 | 4269 | 3005 | 26907 | 26908 | 26909 | 26910 | 26911 =>
          typeof v === 'string' ? JSON.parse(v) : v,
        )
        .Encode((v) => v),
    ),
    maxResults: t.Optional(t.Integer({ maximum: 9007199254740991, default: 200 })),
    locationDescriptor: t.Optional(
      t.UnionEnum(
        ['any', 'accessPoint', 'frontDoorPoint', 'parcelPoint', 'rooftopPoint', 'routingPoint'],
        { default: 'any' },
      ),
    ),
    brief: t.Optional(t.Boolean({ default: false })),
    setBack: t.Optional(t.Integer({ maximum: 9007199254740991, default: 0 })),
  }),
} as const

export type OccupantsModel = {
  [k in keyof typeof OccupantsModel]: UnwrapSchema<(typeof OccupantsModel)[k]>
}
