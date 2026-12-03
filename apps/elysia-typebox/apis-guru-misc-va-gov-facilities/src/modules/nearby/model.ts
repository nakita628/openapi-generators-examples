import { t, type UnwrapSchema } from 'elysia'

export const NearbyModel = {
  getNearbyFacilitiesQuery: t.Object({
    street_address: t.Optional(t.String()),
    city: t.Optional(t.String()),
    state: t.Optional(t.String()),
    zip: t.Optional(t.String({ description: '##### or #####-####' })),
    lat: t.Optional(t.Number({ format: 'float' })),
    lng: t.Optional(t.Number({ format: 'float' })),
    drive_time: t.Optional(
      t
        .Transform(
          t.Union([
            t.Union([
              t.Literal('10'),
              t.Literal('20'),
              t.Literal('30'),
              t.Literal('40'),
              t.Literal('50'),
              t.Literal('60'),
              t.Literal('70'),
              t.Literal('80'),
              t.Literal('90'),
            ]),
            t.UnionEnum([10, 20, 30, 40, 50, 60, 70, 80, 90], { default: 90 }),
          ]),
        )
        .Decode((v): 10 | 20 | 30 | 40 | 50 | 60 | 70 | 80 | 90 =>
          typeof v === 'string' ? JSON.parse(v) : v,
        )
        .Encode((v) => v),
    ),
    'services[]': t.Optional(t.Array(t.String())),
    page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 1 }),
    ),
    per_page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 20 }),
    ),
  }),
} as const

export type NearbyModel = { [k in keyof typeof NearbyModel]: UnwrapSchema<(typeof NearbyModel)[k]> }
