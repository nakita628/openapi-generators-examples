import { t, type UnwrapSchema } from 'elysia'

export const TruckModel = {
  getTruckDirectionsByOutputFormatParams: t.Object({
    outputFormat: t.UnionEnum(['json', 'kml', 'html'], { default: 'json' }),
  }),
  getTruckDirectionsByOutputFormatQuery: t.Object({
    points: t.String(),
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
    roundTrip: t.Optional(t.Boolean({ default: false })),
    departure: t.Optional(t.Date()),
    correctSide: t.Optional(t.Boolean({ default: false })),
    truckRouteMultiplier: t.Optional(t.Integer({ maximum: 9007199254740991, default: 9 })),
    partition: t.Optional(t.String({ default: '' })),
    disable: t.Optional(t.String({ default: 'sc,tf,ev,td' })),
    routeDescription: t.Optional(t.String({ default: 'Routing results' })),
  }),
  postTruckDirectionsByOutputFormatParams: t.Object({
    outputFormat: t.UnionEnum(['json', 'kml', 'html'], { default: 'json' }),
  }),
  postTruckDirectionsByOutputFormatQuery: t.Object({
    points: t.String(),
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
    roundTrip: t.Optional(t.Boolean({ default: false })),
    departure: t.Optional(t.Date()),
    correctSide: t.Optional(t.Boolean({ default: false })),
    truckRouteMultiplier: t.Optional(t.Integer({ maximum: 9007199254740991, default: 9 })),
    partition: t.Optional(t.String({ default: '' })),
    disable: t.Optional(t.String({ default: 'sc,tf,ev,td' })),
    routeDescription: t.Optional(t.String({ default: 'Routing results' })),
  }),
  getTruckDistanceByOutputFormatParams: t.Object({
    outputFormat: t.UnionEnum(['json', 'kml', 'html'], { default: 'json' }),
  }),
  getTruckDistanceByOutputFormatQuery: t.Object({
    points: t.String(),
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
    roundTrip: t.Optional(t.Boolean({ default: false })),
    departure: t.Optional(t.Date()),
    correctSide: t.Optional(t.Boolean({ default: false })),
    truckRouteMultiplier: t.Optional(t.Integer({ maximum: 9007199254740991, default: 9 })),
    disable: t.Optional(t.String({ default: 'sc,tf,ev,td' })),
    routeDescription: t.Optional(t.String({ default: 'Routing results' })),
  }),
  postTruckDistanceByOutputFormatParams: t.Object({
    outputFormat: t.UnionEnum(['json', 'kml', 'html'], { default: 'json' }),
  }),
  postTruckDistanceByOutputFormatQuery: t.Object({
    points: t.String(),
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
    roundTrip: t.Optional(t.Boolean({ default: false })),
    departure: t.Optional(t.Date()),
    correctSide: t.Optional(t.Boolean({ default: false })),
    disable: t.Optional(t.String({ default: 'sc,tf,ev,td' })),
    routeDescription: t.Optional(t.String({ default: 'Routing results' })),
  }),
  getTruckDistanceBetweenPairsByOutputFormatParams: t.Object({
    outputFormat: t.UnionEnum(['json', 'html'], { default: 'json' }),
  }),
  getTruckDistanceBetweenPairsByOutputFormatQuery: t.Object({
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
  postTruckDistanceBetweenPairsByOutputFormatParams: t.Object({
    outputFormat: t.UnionEnum(['json', 'html'], { default: 'json' }),
  }),
  postTruckDistanceBetweenPairsByOutputFormatQuery: t.Object({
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
  getTruckOptimalDirectionsByOutputFormatParams: t.Object({
    outputFormat: t.UnionEnum(['json', 'kml', 'html'], { default: 'json' }),
  }),
  getTruckOptimalDirectionsByOutputFormatQuery: t.Object({
    points: t.String(),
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
    roundTrip: t.Optional(t.Boolean({ default: false })),
    departure: t.Optional(t.Date()),
    correctSide: t.Optional(t.Boolean({ default: false })),
    truckRouteMultiplier: t.Optional(t.Integer({ maximum: 9007199254740991, default: 9 })),
    partition: t.Optional(t.String({ default: '' })),
    disable: t.Optional(t.String({ default: 'sc,tf,ev,td' })),
    routeDescription: t.Optional(t.String({ default: 'Routing results' })),
  }),
  postTruckOptimalDirectionsByOutputFormatParams: t.Object({
    outputFormat: t.UnionEnum(['json', 'kml', 'html'], { default: 'json' }),
  }),
  postTruckOptimalDirectionsByOutputFormatQuery: t.Object({
    points: t.String(),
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
    roundTrip: t.Optional(t.Boolean({ default: false })),
    departure: t.Optional(t.Date()),
    correctSide: t.Optional(t.Boolean({ default: false })),
    truckRouteMultiplier: t.Optional(t.Integer({ maximum: 9007199254740991, default: 9 })),
    partition: t.Optional(t.String({ default: '' })),
    disable: t.Optional(t.String({ default: 'sc,tf,ev,td' })),
    routeDescription: t.Optional(t.String({ default: 'Routing results' })),
  }),
  getTruckOptimalRouteByOutputFormatParams: t.Object({
    outputFormat: t.UnionEnum(['json', 'kml', 'html'], { default: 'json' }),
  }),
  getTruckOptimalRouteByOutputFormatQuery: t.Object({
    points: t.String(),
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
    roundTrip: t.Optional(t.Boolean({ default: false })),
    departure: t.Optional(t.Date()),
    correctSide: t.Optional(t.Boolean({ default: false })),
    truckRouteMultiplier: t.Optional(t.Integer({ maximum: 9007199254740991, default: 9 })),
    partition: t.Optional(t.String({ default: '' })),
    disable: t.Optional(t.String({ default: 'sc,tf,ev,td' })),
    routeDescription: t.Optional(t.String({ default: 'Routing results' })),
  }),
  postTruckOptimalRouteByOutputFormatParams: t.Object({
    outputFormat: t.UnionEnum(['json', 'kml', 'html'], { default: 'json' }),
  }),
  postTruckOptimalRouteByOutputFormatQuery: t.Object({
    points: t.String(),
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
    roundTrip: t.Optional(t.Boolean({ default: false })),
    departure: t.Optional(t.Date()),
    correctSide: t.Optional(t.Boolean({ default: false })),
    truckRouteMultiplier: t.Optional(t.Integer({ maximum: 9007199254740991, default: 9 })),
    partition: t.Optional(t.String({ default: '' })),
    disable: t.Optional(t.String({ default: 'sc,tf,ev,td' })),
    routeDescription: t.Optional(t.String({ default: 'Routing results' })),
  }),
  getTruckRouteByOutputFormatParams: t.Object({
    outputFormat: t.UnionEnum(['json', 'kml', 'html'], { default: 'json' }),
  }),
  getTruckRouteByOutputFormatQuery: t.Object({
    points: t.String(),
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
    roundTrip: t.Optional(t.Boolean({ default: false })),
    departure: t.Optional(t.Date()),
    correctSide: t.Optional(t.Boolean({ default: false })),
    truckRouteMultiplier: t.Optional(t.Integer({ maximum: 9007199254740991, default: 9 })),
    partition: t.Optional(t.String({ default: '' })),
    disable: t.Optional(t.String({ default: 'sc,tf,ev,td' })),
    routeDescription: t.Optional(t.String({ default: 'Routing results' })),
  }),
  postTruckRouteByOutputFormatParams: t.Object({
    outputFormat: t.UnionEnum(['json', 'kml', 'html'], { default: 'json' }),
  }),
  postTruckRouteByOutputFormatQuery: t.Object({
    points: t.String(),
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
    roundTrip: t.Optional(t.Boolean({ default: false })),
    departure: t.Optional(t.Date()),
    correctSide: t.Optional(t.Boolean({ default: false })),
    truckRouteMultiplier: t.Optional(t.Integer({ maximum: 9007199254740991, default: 9 })),
    partition: t.Optional(t.String({ default: '' })),
    disable: t.Optional(t.String({ default: 'sc,tf,ev,td' })),
    routeDescription: t.Optional(t.String({ default: 'Routing results' })),
  }),
} as const

export type TruckModel = { [k in keyof typeof TruckModel]: UnwrapSchema<(typeof TruckModel)[k]> }
