import { t, type UnwrapSchema } from 'elysia'

export const Jb2008Model = {
  appApiEndpointsJB2008SampleAtmosphereQuery: t.Object({
    year: t.Integer({ maximum: 9007199254740991, example: 2020 }),
    month: t.Integer({ maximum: 9007199254740991, example: 5 }),
    day: t.Integer({ maximum: 9007199254740991, example: 23 }),
    altitude: t.Number({ example: 300 }),
    geodetic_latitude: t.Number({ example: 42 }),
    geodetic_longitude: t.Number({ example: 42 }),
    utc: t.Number({ example: 2 }),
  }),
  appApiEndpointsJB2008SampleAtmosphereResponse200: t.Object({
    at_alt_temp: t.Optional(
      t.Object({ units: t.Optional(t.String()), value: t.Optional(t.Number()) }),
    ),
    exospheric_temp: t.Optional(
      t.Object({ units: t.Optional(t.String()), value: t.Optional(t.Number()) }),
    ),
    total_mass_density: t.Optional(
      t.Object({ units: t.Optional(t.String()), value: t.Optional(t.Number()) }),
    ),
  }),
} as const

export type Jb2008Model = { [k in keyof typeof Jb2008Model]: UnwrapSchema<(typeof Jb2008Model)[k]> }
