import { t, type UnwrapSchema } from 'elysia'

export const LocationModel = {
  getLocationQuery: t.Object({ uid: t.String(), apiKey: t.Optional(t.String()) }),
  getLocationSearchQuery: t.Object({
    pageNumber: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    pageSize: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    apiKey: t.Optional(t.String()),
  }),
  postLocationSearchQuery: t.Object({
    pageNumber: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    pageSize: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    sort: t.Optional(t.String()),
    apiKey: t.Optional(t.String()),
  }),
  postLocationSearchBody: t.Object({
    name: t.Optional(t.String({ description: 'Location name' })),
    earthlyLocation: t.Optional(
      t.BooleanString({ description: 'Whether it should be an earthly location' }),
    ),
    fictionalLocation: t.Optional(
      t.BooleanString({ description: 'Whether it should be a fictional location' }),
    ),
    religiousLocation: t.Optional(
      t.BooleanString({ description: 'Whether it should be a religious location' }),
    ),
    geographicalLocation: t.Optional(
      t.BooleanString({ description: 'Whether it should be a geographical location' }),
    ),
    bodyOfWater: t.Optional(
      t.BooleanString({ description: 'Whether it should be a body of water' }),
    ),
    country: t.Optional(t.BooleanString({ description: 'Whether it should be a country' })),
    subnationalEntity: t.Optional(
      t.BooleanString({ description: 'Whether it should be a subnational entity' }),
    ),
    settlement: t.Optional(t.BooleanString({ description: 'Whether it should be a settlement' })),
    usSettlement: t.Optional(
      t.BooleanString({ description: 'Whether it should be a US settlement' }),
    ),
    bajoranSettlement: t.Optional(
      t.BooleanString({ description: 'Whether it should be a Bajoran settlement' }),
    ),
    colony: t.Optional(t.BooleanString({ description: 'Whether it should be a colony' })),
    landform: t.Optional(t.BooleanString({ description: 'Whether it should be a landform' })),
    landmark: t.Optional(t.BooleanString({ description: 'Whether it should be a landmark' })),
    road: t.Optional(t.BooleanString({ description: 'Whether it should be a road' })),
    structure: t.Optional(t.BooleanString({ description: 'Whether it should be a structure' })),
    shipyard: t.Optional(t.BooleanString({ description: 'Whether it should be a shipyard' })),
    buildingInterior: t.Optional(
      t.BooleanString({ description: 'Whether it should be a building interior' }),
    ),
    establishment: t.Optional(
      t.BooleanString({ description: 'Whether it should be a establishment' }),
    ),
    medicalEstablishment: t.Optional(
      t.BooleanString({ description: 'Whether it should be a medical establishment' }),
    ),
    ds9Establishment: t.Optional(
      t.BooleanString({ description: 'Whether it should be a DS9 establishment' }),
    ),
    school: t.Optional(t.BooleanString({ description: 'Whether it should be a school' })),
    mirror: t.Optional(
      t.BooleanString({ description: 'Whether this location should be from mirror universe' }),
    ),
    alternateReality: t.Optional(
      t.BooleanString({ description: 'Whether this location should be from alternate reality' }),
    ),
  }),
} as const

export type LocationModel = {
  [k in keyof typeof LocationModel]: UnwrapSchema<(typeof LocationModel)[k]>
}
