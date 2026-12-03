import { t, type UnwrapSchema } from 'elysia'

export const NamesModel = {
  getNamesChangesQuery: t.Object({
    outputFormat: t.UnionEnum(['json', 'xml', 'kml', 'csv'], { default: 'json' }),
    fromDate: t.Integer({ maximum: 9007199254740991 }),
    toDate: t.Integer({ maximum: 9007199254740991 }),
    featureClass: t.Optional(t.String({ default: '*' })),
    featureCategory: t.Optional(t.String({ default: '*' })),
    featureType: t.Optional(t.String({ default: '*' })),
    sortBy: t.Optional(t.UnionEnum(['name', 'featureType', 'decisionDate'], { default: 'name' })),
    outputSRS: t.Optional(
      t
        .Transform(
          t.Union([
            t.Union([
              t.Literal('4326'),
              t.Literal('4269'),
              t.Literal('3005'),
              t.Literal('3857'),
              t.Literal('26907'),
              t.Literal('26908'),
              t.Literal('26909'),
              t.Literal('26910'),
              t.Literal('26911'),
            ]),
            t.UnionEnum([4326, 4269, 3005, 3857, 26907, 26908, 26909, 26910, 26911], {
              default: 4326,
            }),
          ]),
        )
        .Decode((v): 4326 | 4269 | 3005 | 3857 | 26907 | 26908 | 26909 | 26910 | 26911 =>
          typeof v === 'string' ? JSON.parse(v) : v,
        )
        .Encode((v) => v),
    ),
    embed: t.Optional(
      t
        .Transform(
          t.Union([
            t.Union([t.Literal('0'), t.Literal('1')]),
            t.UnionEnum([0, 1], { default: undefined }),
          ]),
        )
        .Decode((v): 0 | 1 => (typeof v === 'string' ? JSON.parse(v) : v))
        .Encode((v) => v),
    ),
    outputStyle: t.Optional(t.UnionEnum(['summary', 'detail'], { default: 'summary' })),
    itemsPerPage: t.Optional(t.Integer({ maximum: 9007199254740991, default: 20 })),
    startIndex: t.Optional(t.Integer({ maximum: 9007199254740991, default: 1 })),
  }),
  getNamesDecisionsRecentQuery: t.Object({
    outputFormat: t.UnionEnum(['json', 'xml', 'kml', 'csv'], { default: 'json' }),
    days: t.Integer({ maximum: 9007199254740991, default: 30 }),
    featureClass: t.Optional(t.String({ default: '*' })),
    featureCategory: t.Optional(t.String({ default: '*' })),
    featureType: t.Optional(t.String({ default: '*' })),
    sortBy: t.Optional(t.UnionEnum(['name', 'featureType', 'decisionDate'], { default: 'name' })),
    outputSRS: t.Optional(
      t
        .Transform(
          t.Union([
            t.Union([
              t.Literal('4326'),
              t.Literal('4269'),
              t.Literal('3005'),
              t.Literal('3857'),
              t.Literal('26907'),
              t.Literal('26908'),
              t.Literal('26909'),
              t.Literal('26910'),
              t.Literal('26911'),
            ]),
            t.UnionEnum([4326, 4269, 3005, 3857, 26907, 26908, 26909, 26910, 26911], {
              default: 4326,
            }),
          ]),
        )
        .Decode((v): 4326 | 4269 | 3005 | 3857 | 26907 | 26908 | 26909 | 26910 | 26911 =>
          typeof v === 'string' ? JSON.parse(v) : v,
        )
        .Encode((v) => v),
    ),
    embed: t.Optional(
      t
        .Transform(
          t.Union([
            t.Union([t.Literal('0'), t.Literal('1')]),
            t.UnionEnum([0, 1], { default: undefined }),
          ]),
        )
        .Decode((v): 0 | 1 => (typeof v === 'string' ? JSON.parse(v) : v))
        .Encode((v) => v),
    ),
    outputStyle: t.Optional(t.UnionEnum(['summary', 'detail'], { default: 'summary' })),
    itemsPerPage: t.Optional(t.Integer({ maximum: 9007199254740991, default: 20 })),
    startIndex: t.Optional(t.Integer({ maximum: 9007199254740991, default: 1 })),
  }),
  getNamesDecisionsYearQuery: t.Object({
    outputFormat: t.UnionEnum(['json', 'xml', 'kml', 'csv'], { default: 'json' }),
    year: t.Integer({ maximum: 9007199254740991 }),
    featureClass: t.Optional(t.String({ default: '*' })),
    featureCategory: t.Optional(t.String({ default: '*' })),
    featureType: t.Optional(t.String({ default: '*' })),
    sortBy: t.Optional(t.UnionEnum(['name', 'featureType', 'decisionDate'], { default: 'name' })),
    outputSRS: t.Optional(
      t
        .Transform(
          t.Union([
            t.Union([
              t.Literal('4326'),
              t.Literal('4269'),
              t.Literal('3005'),
              t.Literal('3857'),
              t.Literal('26907'),
              t.Literal('26908'),
              t.Literal('26909'),
              t.Literal('26910'),
              t.Literal('26911'),
            ]),
            t.UnionEnum([4326, 4269, 3005, 3857, 26907, 26908, 26909, 26910, 26911], {
              default: 4326,
            }),
          ]),
        )
        .Decode((v): 4326 | 4269 | 3005 | 3857 | 26907 | 26908 | 26909 | 26910 | 26911 =>
          typeof v === 'string' ? JSON.parse(v) : v,
        )
        .Encode((v) => v),
    ),
    embed: t.Optional(
      t
        .Transform(
          t.Union([
            t.Union([t.Literal('0'), t.Literal('1')]),
            t.UnionEnum([0, 1], { default: undefined }),
          ]),
        )
        .Decode((v): 0 | 1 => (typeof v === 'string' ? JSON.parse(v) : v))
        .Encode((v) => v),
    ),
    outputStyle: t.Optional(t.UnionEnum(['summary', 'detail'], { default: 'summary' })),
    itemsPerPage: t.Optional(t.Integer({ maximum: 9007199254740991, default: 20 })),
    startIndex: t.Optional(t.Integer({ maximum: 9007199254740991, default: 1 })),
  }),
  getNamesInsideQuery: t.Object({
    outputFormat: t.UnionEnum(['json', 'xml', 'kml', 'csv'], { default: 'json' }),
    bbox: t.String(),
    featureClass: t.Optional(t.String({ default: '*' })),
    featureCategory: t.Optional(t.String({ default: '*' })),
    featureType: t.Optional(t.String({ default: '*' })),
    sortBy: t.Optional(t.UnionEnum(['name', 'featureType', 'decisionDate'], { default: 'name' })),
    outputSRS: t.Optional(
      t
        .Transform(
          t.Union([
            t.Union([
              t.Literal('4326'),
              t.Literal('4269'),
              t.Literal('3005'),
              t.Literal('3857'),
              t.Literal('26907'),
              t.Literal('26908'),
              t.Literal('26909'),
              t.Literal('26910'),
              t.Literal('26911'),
            ]),
            t.UnionEnum([4326, 4269, 3005, 3857, 26907, 26908, 26909, 26910, 26911], {
              default: 4326,
            }),
          ]),
        )
        .Decode((v): 4326 | 4269 | 3005 | 3857 | 26907 | 26908 | 26909 | 26910 | 26911 =>
          typeof v === 'string' ? JSON.parse(v) : v,
        )
        .Encode((v) => v),
    ),
    embed: t.Optional(
      t
        .Transform(
          t.Union([
            t.Union([t.Literal('0'), t.Literal('1')]),
            t.UnionEnum([0, 1], { default: undefined }),
          ]),
        )
        .Decode((v): 0 | 1 => (typeof v === 'string' ? JSON.parse(v) : v))
        .Encode((v) => v),
    ),
    outputStyle: t.Optional(t.UnionEnum(['summary', 'detail'], { default: 'summary' })),
    itemsPerPage: t.Optional(t.Integer({ maximum: 9007199254740991, default: 20 })),
    startIndex: t.Optional(t.Integer({ maximum: 9007199254740991, default: 1 })),
  }),
  getNamesNearQuery: t.Object({
    outputFormat: t.UnionEnum(['json', 'xml', 'kml', 'csv'], { default: 'json' }),
    featurePoint: t.String(),
    distance: t.String(),
    featureClass: t.Optional(t.String({ default: '*' })),
    featureCategory: t.Optional(t.String({ default: '*' })),
    featureType: t.Optional(t.String({ default: '*' })),
    sortBy: t.Optional(t.UnionEnum(['name', 'featureType', 'decisionDate'], { default: 'name' })),
    outputSRS: t.Optional(
      t
        .Transform(
          t.Union([
            t.Union([
              t.Literal('4326'),
              t.Literal('4269'),
              t.Literal('3005'),
              t.Literal('3857'),
              t.Literal('26907'),
              t.Literal('26908'),
              t.Literal('26909'),
              t.Literal('26910'),
              t.Literal('26911'),
            ]),
            t.UnionEnum([4326, 4269, 3005, 3857, 26907, 26908, 26909, 26910, 26911], {
              default: 4326,
            }),
          ]),
        )
        .Decode((v): 4326 | 4269 | 3005 | 3857 | 26907 | 26908 | 26909 | 26910 | 26911 =>
          typeof v === 'string' ? JSON.parse(v) : v,
        )
        .Encode((v) => v),
    ),
    embed: t.Optional(
      t
        .Transform(
          t.Union([
            t.Union([t.Literal('0'), t.Literal('1')]),
            t.UnionEnum([0, 1], { default: undefined }),
          ]),
        )
        .Decode((v): 0 | 1 => (typeof v === 'string' ? JSON.parse(v) : v))
        .Encode((v) => v),
    ),
    outputStyle: t.Optional(t.UnionEnum(['summary', 'detail'], { default: 'summary' })),
    itemsPerPage: t.Optional(t.Integer({ maximum: 9007199254740991, default: 20 })),
    startIndex: t.Optional(t.Integer({ maximum: 9007199254740991, default: 1 })),
  }),
  getNamesNotOfficialSearchQuery: t.Object({
    outputFormat: t.UnionEnum(['json', 'xml', 'kml', 'csv'], { default: 'json' }),
    name: t.String(),
    exactSpelling: t.Optional(
      t
        .Transform(
          t.Union([t.Union([t.Literal('0'), t.Literal('1')]), t.UnionEnum([0, 1], { default: 0 })]),
        )
        .Decode((v): 0 | 1 => (typeof v === 'string' ? JSON.parse(v) : v))
        .Encode((v) => v),
    ),
    featureClass: t.Optional(t.String({ default: '*' })),
    featureCategory: t.Optional(t.String({ default: '*' })),
    featureType: t.Optional(t.String({ default: '*' })),
    sortBy: t.Optional(
      t.UnionEnum(['relevance', 'name', 'featureType', 'decisionDate'], { default: 'relevance' }),
    ),
    outputSRS: t.Optional(
      t
        .Transform(
          t.Union([
            t.Union([
              t.Literal('4326'),
              t.Literal('4269'),
              t.Literal('3005'),
              t.Literal('3857'),
              t.Literal('26907'),
              t.Literal('26908'),
              t.Literal('26909'),
              t.Literal('26910'),
              t.Literal('26911'),
            ]),
            t.UnionEnum([4326, 4269, 3005, 3857, 26907, 26908, 26909, 26910, 26911], {
              default: 4326,
            }),
          ]),
        )
        .Decode((v): 4326 | 4269 | 3005 | 3857 | 26907 | 26908 | 26909 | 26910 | 26911 =>
          typeof v === 'string' ? JSON.parse(v) : v,
        )
        .Encode((v) => v),
    ),
    embed: t.Optional(
      t
        .Transform(
          t.Union([
            t.Union([t.Literal('0'), t.Literal('1')]),
            t.UnionEnum([0, 1], { default: undefined }),
          ]),
        )
        .Decode((v): 0 | 1 => (typeof v === 'string' ? JSON.parse(v) : v))
        .Encode((v) => v),
    ),
    outputStyle: t.Optional(t.UnionEnum(['summary', 'detail'], { default: 'summary' })),
    itemsPerPage: t.Optional(t.Integer({ maximum: 9007199254740991, default: 20 })),
    startIndex: t.Optional(t.Integer({ maximum: 9007199254740991, default: 1 })),
  }),
  getNamesOfficialSearchQuery: t.Object({
    outputFormat: t.UnionEnum(['json', 'xml', 'kml', 'csv'], { default: 'json' }),
    name: t.String(),
    exactSpelling: t.Optional(
      t
        .Transform(
          t.Union([t.Union([t.Literal('0'), t.Literal('1')]), t.UnionEnum([0, 1], { default: 0 })]),
        )
        .Decode((v): 0 | 1 => (typeof v === 'string' ? JSON.parse(v) : v))
        .Encode((v) => v),
    ),
    featureClass: t.Optional(t.String({ default: '*' })),
    featureCategory: t.Optional(t.String({ default: '*' })),
    featureType: t.Optional(t.String({ default: '*' })),
    sortBy: t.Optional(
      t.UnionEnum(['relevance', 'name', 'featureType', 'decisionDate'], { default: 'relevance' }),
    ),
    outputSRS: t.Optional(
      t
        .Transform(
          t.Union([
            t.Union([
              t.Literal('4326'),
              t.Literal('4269'),
              t.Literal('3005'),
              t.Literal('3857'),
              t.Literal('26907'),
              t.Literal('26908'),
              t.Literal('26909'),
              t.Literal('26910'),
              t.Literal('26911'),
            ]),
            t.UnionEnum([4326, 4269, 3005, 3857, 26907, 26908, 26909, 26910, 26911], {
              default: 4326,
            }),
          ]),
        )
        .Decode((v): 4326 | 4269 | 3005 | 3857 | 26907 | 26908 | 26909 | 26910 | 26911 =>
          typeof v === 'string' ? JSON.parse(v) : v,
        )
        .Encode((v) => v),
    ),
    embed: t.Optional(
      t
        .Transform(
          t.Union([
            t.Union([t.Literal('0'), t.Literal('1')]),
            t.UnionEnum([0, 1], { default: undefined }),
          ]),
        )
        .Decode((v): 0 | 1 => (typeof v === 'string' ? JSON.parse(v) : v))
        .Encode((v) => v),
    ),
    outputStyle: t.Optional(t.UnionEnum(['summary', 'detail'], { default: 'summary' })),
    itemsPerPage: t.Optional(t.Integer({ maximum: 9007199254740991, default: 20 })),
    startIndex: t.Optional(t.Integer({ maximum: 9007199254740991, default: 1 })),
  }),
  getNamesSearchQuery: t.Object({
    outputFormat: t.UnionEnum(['json', 'xml', 'kml', 'csv'], { default: 'json' }),
    name: t.String(),
    exactSpelling: t.Optional(
      t
        .Transform(
          t.Union([t.Union([t.Literal('0'), t.Literal('1')]), t.UnionEnum([0, 1], { default: 0 })]),
        )
        .Decode((v): 0 | 1 => (typeof v === 'string' ? JSON.parse(v) : v))
        .Encode((v) => v),
    ),
    featureClass: t.Optional(t.String({ default: '*' })),
    featureCategory: t.Optional(t.String({ default: '*' })),
    featureType: t.Optional(t.String({ default: '*' })),
    sortBy: t.Optional(
      t.UnionEnum(['relevance', 'name', 'featureType', 'decisionDate'], { default: 'relevance' }),
    ),
    outputSRS: t.Optional(
      t
        .Transform(
          t.Union([
            t.Union([
              t.Literal('4326'),
              t.Literal('4269'),
              t.Literal('3005'),
              t.Literal('3857'),
              t.Literal('26907'),
              t.Literal('26908'),
              t.Literal('26909'),
              t.Literal('26910'),
              t.Literal('26911'),
            ]),
            t.UnionEnum([4326, 4269, 3005, 3857, 26907, 26908, 26909, 26910, 26911], {
              default: 4326,
            }),
          ]),
        )
        .Decode((v): 4326 | 4269 | 3005 | 3857 | 26907 | 26908 | 26909 | 26910 | 26911 =>
          typeof v === 'string' ? JSON.parse(v) : v,
        )
        .Encode((v) => v),
    ),
    embed: t.Optional(
      t
        .Transform(
          t.Union([
            t.Union([t.Literal('0'), t.Literal('1')]),
            t.UnionEnum([0, 1], { default: undefined }),
          ]),
        )
        .Decode((v): 0 | 1 => (typeof v === 'string' ? JSON.parse(v) : v))
        .Encode((v) => v),
    ),
    outputStyle: t.Optional(t.UnionEnum(['summary', 'detail'], { default: 'summary' })),
    itemsPerPage: t.Optional(t.Integer({ maximum: 9007199254740991, default: 20 })),
    startIndex: t.Optional(t.Integer({ maximum: 9007199254740991, default: 1 })),
  }),
} as const

export type NamesModel = { [k in keyof typeof NamesModel]: UnwrapSchema<(typeof NamesModel)[k]> }
