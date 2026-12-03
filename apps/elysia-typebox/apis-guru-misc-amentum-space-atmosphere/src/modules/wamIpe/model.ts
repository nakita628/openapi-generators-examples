import { t, type UnwrapSchema } from 'elysia'

export const WamIpeModel = {
  appApiWfsEndpointsWFSGetValuesQuery: t.Object({
    latitude: t.Number({ example: 42 }),
    longitude: t.Number({ example: 42 }),
    altitude: t.Number({ example: 300 }),
    year: t.Integer({ maximum: 9007199254740991, example: 2020 }),
    month: t.Integer({ maximum: 9007199254740991, example: 5 }),
    day: t.Integer({ maximum: 9007199254740991, example: 23 }),
    hour: t.Integer({ maximum: 9007199254740991, example: 15 }),
    minute: t.Integer({ maximum: 9007199254740991, example: 10 }),
  }),
  appApiWfsEndpointsWFSGetValuesResponse200: t.Object(
    {
      N2_density: t.Optional(
        t.Object(
          { units: t.Optional(t.String()), value: t.Optional(t.Number()) },
          { description: 'Molecular nitrogen density in (/m3).\n' },
        ),
      ),
      O2_density: t.Optional(
        t.Object(
          { units: t.Optional(t.String()), value: t.Optional(t.Number()) },
          { description: 'Moleculary oxygen density in (/m3).\n' },
        ),
      ),
      O_density: t.Optional(
        t.Object(
          { units: t.Optional(t.String()), value: t.Optional(t.Number()) },
          { description: 'Oxygen atomic density in (/m3).\n' },
        ),
      ),
      eastward_wind_neutral: t.Optional(
        t.Object(
          { units: t.Optional(t.String()), value: t.Optional(t.Number()) },
          { description: 'Easterly component of neutral wind velocity in (m/s).\n' },
        ),
      ),
      northward_wind_neutral: t.Optional(
        t.Object(
          { units: t.Optional(t.String()), value: t.Optional(t.Number()) },
          { description: 'Northerly component of neutral wind velocity in (m/s).\n' },
        ),
      ),
      point: t.Optional(
        t.Object(
          {
            altitude: t.Optional(t.Number()),
            latitude: t.Optional(t.Number()),
            longitude: t.Optional(t.Number()),
          },
          { description: 'The given point in the request.' },
        ),
      ),
      temp_neutral: t.Optional(
        t.Object(
          { units: t.Optional(t.String()), value: t.Optional(t.Number()) },
          { description: 'Temperature of the atmosphere in (K).\n' },
        ),
      ),
      total_mass_density: t.Optional(
        t.Object(
          { units: t.Optional(t.String()), value: t.Optional(t.Number()) },
          { description: 'Total mass density (kg/m3).\n' },
        ),
      ),
      upward_wind_neutral: t.Optional(
        t.Object(
          { units: t.Optional(t.String()), value: t.Optional(t.Number()) },
          { description: 'Upward component of neutral wind velocity in (m/s).\n' },
        ),
      ),
    },
    {
      example: {
        N2_density: { units: '/m3', value: 1.8508440362185578e25 },
        O2_density: { units: '/m3', value: 5.005040353829904e24 },
        O_density: { units: '/m3', value: 4279507561218048 },
        eastward_wind_neutral: { units: 'm/s', value: 0.15444904565811157 },
        northward_wind_neutral: { units: 'm/s', value: -9.831161499023438 },
        point: { altitude: 327.6, latitude: 30, longitude: 348 },
        temp_neutral: { units: 'K', value: 296.2078 },
        total_mass_density: { units: 'kg/m3', value: 4.124548465486878e-11 },
        upward_wind_neutral: { units: 'm/s', value: -0.00033221824560314417 },
      },
    },
  ),
} as const

export type WamIpeModel = { [k in keyof typeof WamIpeModel]: UnwrapSchema<(typeof WamIpeModel)[k]> }
