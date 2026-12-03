import { t, type UnwrapSchema } from 'elysia'

export const SitesModel = {
  getSitesNearByOutputFormatParams: t.Object({
    outputFormat: t.UnionEnum(['json', 'geojson', 'xhtml', 'kml', 'gml', 'csv', 'shpz'], {
      default: 'json',
    }),
  }),
  getSitesNearByOutputFormatQuery: t.Object({
    point: t.String(),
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
    setBack: t.Optional(t.Integer({ maximum: 9007199254740991, default: 0 })),
    brief: t.Optional(t.Boolean({ default: false })),
    excludeUnits: t.Optional(t.Boolean({ default: false })),
    onlyCivic: t.Optional(t.Boolean({ default: false })),
  }),
  getSitesNearestByOutputFormatParams: t.Object({
    outputFormat: t.UnionEnum(['json', 'geojson', 'xhtml', 'kml', 'gml', 'csv', 'shpz'], {
      default: 'json',
    }),
  }),
  getSitesNearestByOutputFormatQuery: t.Object({
    point: t.String(),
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
    locationDescriptor: t.Optional(
      t.UnionEnum(
        ['any', 'accessPoint', 'frontDoorPoint', 'parcelPoint', 'rooftopPoint', 'routingPoint'],
        { default: 'any' },
      ),
    ),
    setBack: t.Optional(t.Integer({ maximum: 9007199254740991, default: 0 })),
    brief: t.Optional(t.Boolean({ default: false })),
    excludeUnits: t.Optional(t.Boolean({ default: false })),
    onlyCivic: t.Optional(t.Boolean({ default: false })),
  }),
  getSitesWithinByOutputFormatParams: t.Object({
    outputFormat: t.UnionEnum(['json', 'geojson', 'xhtml', 'kml', 'gml', 'csv', 'shpz'], {
      default: 'json',
    }),
  }),
  getSitesWithinByOutputFormatQuery: t.Object({
    bbox: t.String(),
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
    setBack: t.Optional(t.Integer({ maximum: 9007199254740991, default: 0 })),
    brief: t.Optional(t.Boolean({ default: false })),
    excludeUnits: t.Optional(t.Boolean({ default: false })),
    onlyCivic: t.Optional(t.Boolean({ default: false })),
  }),
  getSitesBySiteIDSubsitesByOutputFormatParams: t.Object({
    siteID: t.String(),
    outputFormat: t.UnionEnum(['json', 'geojson', 'xhtml', 'kml', 'gml', 'csv', 'shpz'], {
      default: 'json',
    }),
  }),
  getSitesBySiteIDSubsitesByOutputFormatQuery: t.Object({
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
} as const

export type SitesModel = { [k in keyof typeof SitesModel]: UnwrapSchema<(typeof SitesModel)[k]> }
