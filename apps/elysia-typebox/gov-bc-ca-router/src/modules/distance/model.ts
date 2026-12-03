import { t, type UnwrapSchema } from 'elysia'

export const DistanceModel = {
  getDistanceBetweenPairsByOutputFormatParams: t.Object({
    outputFormat: t.UnionEnum(['json', 'html'], { default: 'json' }),
  }),
  getDistanceBetweenPairsByOutputFormatQuery: t.Object({
    fromPoints: t.String(),
    toPoints: t.String(),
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
    criteria: t.Optional(t.UnionEnum(['shortest', 'fastest'], { default: 'shortest' })),
    distanceUnit: t.Optional(t.UnionEnum(['km', 'mi'], { default: 'km' })),
    departure: t.Optional(t.Date()),
    correctSide: t.Optional(t.Boolean({ default: false })),
    disable: t.Optional(t.String({ default: 'sc,tf,ev,td' })),
    routeDescription: t.Optional(t.String({ default: 'Routing results' })),
    maxPairs: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  postDistanceBetweenPairsByOutputFormatParams: t.Object({
    outputFormat: t.UnionEnum(['json', 'html'], { default: 'json' }),
  }),
  postDistanceBetweenPairsByOutputFormatQuery: t.Object({
    fromPoints: t.String(),
    toPoints: t.String(),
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
    criteria: t.Optional(t.UnionEnum(['shortest', 'fastest'], { default: 'shortest' })),
    distanceUnit: t.Optional(t.UnionEnum(['km', 'mi'], { default: 'km' })),
    departure: t.Optional(t.Date()),
    correctSide: t.Optional(t.Boolean({ default: false })),
    disable: t.Optional(t.String({ default: 'sc,tf,ev,td' })),
    routeDescription: t.Optional(t.String({ default: 'Routing results' })),
    maxPairs: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
} as const

export type DistanceModel = {
  [k in keyof typeof DistanceModel]: UnwrapSchema<(typeof DistanceModel)[k]>
}
