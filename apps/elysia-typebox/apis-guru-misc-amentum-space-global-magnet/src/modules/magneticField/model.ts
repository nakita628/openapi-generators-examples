import { t, type UnwrapSchema } from 'elysia'

export const MagneticFieldModel = {
  appApiWmmEndpointsWMMMagneticFieldQuery: t.Object({
    altitude: t.Number({ example: 10 }),
    latitude: t.Number({ example: 80 }),
    longitude: t.Number({ example: 100 }),
    year: t.Number({ example: 2020.5 }),
  }),
  appApiWmmEndpointsWMMMagneticFieldResponse200: t.Object(
    {
      declination: t.Optional(
        t.Object(
          { units: t.Optional(t.String()), value: t.Optional(t.Number()) },
          {
            description:
              'The angle in the horizontal plane between magnetic north and true north. Declination is positive when magnetic north is east of true north.\n',
          },
        ),
      ),
      grid_variation: t.Optional(
        t.Object(
          { units: t.Optional(t.String()), value: t.Optional(t.Number()) },
          {
            description:
              'Referenced to grid north, referenced to 0 deg meridian of a polar stereographic projection.  Only defined for latitudes greater than 55 degrees and less than -55 degrees (arctic and antarctic).\n',
          },
        ),
      ),
      inclination: t.Optional(
        t.Object(
          { units: t.Optional(t.String()), value: t.Optional(t.Number()) },
          {
            description:
              "Also known as 'dip', is the angle made between the horizontal plane and the magnetic field vector at some position. Positive inclination corresponds to a downward pointing. \n",
          },
        ),
      ),
      total_intensity: t.Optional(
        t.Object(
          { units: t.Optional(t.String()), value: t.Optional(t.Number()) },
          { description: 'Total magnetic field intensity in nano Teslas.\n' },
        ),
      ),
    },
    {
      example: {
        declination: { units: 'Deg', value: 34.144142150878906 },
        grid_variation: { units: -65.8558578491211, value: 'Deg' },
        inclination: { units: 'Deg', value: 87.98262786865234 },
        total_intensity: { units: 'nT', value: 58421.87109375 },
      },
    },
  ),
} as const

export type MagneticFieldModel = {
  [k in keyof typeof MagneticFieldModel]: UnwrapSchema<(typeof MagneticFieldModel)[k]>
}
