import { t, type UnwrapSchema } from 'elysia'

export const Nrlmsise00Model = {
  appApiEndpointsNRLMSISE00SampleAtmosphereQuery: t.Object({
    year: t.Integer({ maximum: 9007199254740991, example: 2020 }),
    month: t.Integer({ maximum: 9007199254740991, example: 5 }),
    day: t.Integer({ maximum: 9007199254740991, example: 23 }),
    altitude: t.Number({ example: 300 }),
    geodetic_latitude: t.Number({ example: 42 }),
    geodetic_longitude: t.Number({ example: 42 }),
    utc: t.Number({ example: 2 }),
    f107a: t.Optional(t.Number({ example: 120 })),
    f107: t.Optional(t.Number({ example: 120 })),
    ap: t.Optional(t.Number({ example: 30 })),
  }),
  appApiEndpointsNRLMSISE00SampleAtmosphereResponse200: t.Object({
    Ar_density: t.Optional(
      t.Object({ units: t.Optional(t.String()), value: t.Optional(t.Number()) }),
    ),
    H_density: t.Optional(
      t.Object({ units: t.Optional(t.String()), value: t.Optional(t.Number()) }),
    ),
    He_density: t.Optional(
      t.Object({ units: t.Optional(t.String()), value: t.Optional(t.Number()) }),
    ),
    N2_density: t.Optional(
      t.Object({ units: t.Optional(t.String()), value: t.Optional(t.Number()) }),
    ),
    N_density: t.Optional(
      t.Object({ units: t.Optional(t.String()), value: t.Optional(t.Number()) }),
    ),
    O2_density: t.Optional(
      t.Object({ units: t.Optional(t.String()), value: t.Optional(t.Number()) }),
    ),
    O_density: t.Optional(
      t.Object({ units: t.Optional(t.String()), value: t.Optional(t.Number()) }),
    ),
    anomalous_O_density: t.Optional(
      t.Object({ units: t.Optional(t.String()), value: t.Optional(t.Number()) }),
    ),
    ap: t.Optional(t.Object({ value: t.Optional(t.Number()) })),
    at_alt_temp: t.Optional(
      t.Object({ units: t.Optional(t.String()), value: t.Optional(t.Number()) }),
    ),
    exospheric_temp: t.Optional(
      t.Object({ units: t.Optional(t.String()), value: t.Optional(t.Number()) }),
    ),
    f107: t.Optional(t.Object({ units: t.Optional(t.String()), value: t.Optional(t.Number()) })),
    f107a: t.Optional(t.Object({ units: t.Optional(t.String()), value: t.Optional(t.Number()) })),
    total_mass_density: t.Optional(
      t.Object({ units: t.Optional(t.String()), value: t.Optional(t.Number()) }),
    ),
  }),
} as const

export type Nrlmsise00Model = {
  [k in keyof typeof Nrlmsise00Model]: UnwrapSchema<(typeof Nrlmsise00Model)[k]>
}
