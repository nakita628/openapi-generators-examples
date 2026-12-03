import { t, type UnwrapSchema } from 'elysia'

export const IntersectionsModel = {
  getIntersectionsNearByOutputFormatParams: t.Object({
    outputFormat: t.UnionEnum(['json', 'geojson', 'xhtml', 'kml', 'gml', 'csv', 'shpz'], {
      default: 'json',
    }),
  }),
  getIntersectionsNearByOutputFormatQuery: t.Object({
    point: t.String(),
    maxDistance: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    outputSRS: t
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
    maxResults: t.Optional(t.Integer({ maximum: 9007199254740991, default: 1 })),
    minDegree: t.Optional(t.Integer({ maximum: 9007199254740991, default: 2 })),
    maxDegree: t.Optional(t.Integer({ maximum: 9007199254740991, default: 100 })),
  }),
  getIntersectionsNearestByOutputFormatParams: t.Object({
    outputFormat: t.UnionEnum(['json', 'geojson', 'xhtml', 'kml', 'gml', 'csv', 'shpz'], {
      default: 'json',
    }),
  }),
  getIntersectionsNearestByOutputFormatQuery: t.Object({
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
    minDegree: t.Optional(t.Integer({ maximum: 9007199254740991, default: 2 })),
    maxDegree: t.Optional(t.Integer({ maximum: 9007199254740991, default: 100 })),
  }),
  getIntersectionsWithinByOutputFormatParams: t.Object({
    outputFormat: t.UnionEnum(['json', 'geojson', 'xhtml', 'kml', 'gml', 'csv', 'shpz'], {
      default: 'json',
    }),
  }),
  getIntersectionsWithinByOutputFormatQuery: t.Object({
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
    maxResults: t.Optional(t.Integer({ maximum: 9007199254740991, default: 200 })),
    minDegree: t.Optional(t.Integer({ maximum: 9007199254740991, default: 2 })),
    maxDegree: t.Optional(t.Integer({ maximum: 9007199254740991, default: 100 })),
  }),
} as const

export type IntersectionsModel = {
  [k in keyof typeof IntersectionsModel]: UnwrapSchema<(typeof IntersectionsModel)[k]>
}
