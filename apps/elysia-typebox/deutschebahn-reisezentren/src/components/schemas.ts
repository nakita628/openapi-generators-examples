import { t } from 'elysia'

export const ErrorSchema = t.Object({
  code: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  message: t.Optional(t.String()),
})

export const OpeningTimeSchema = t.Array(t.String())

export const TravelCenterSchema = t.Object({
  address: t.Optional(t.String({ description: 'Street address of travel center' })),
  city: t.Optional(t.String({ description: 'City of travel center' })),
  id: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Identifying number' })),
  lat: t.Optional(t.Number({ description: 'Latitude of travel center location' })),
  lon: t.Optional(t.Number({ description: 'Longitude of travel center location' })),
  name: t.Optional(t.String({ description: 'Name of travel center' })),
  openingTimes: t.Optional(
    t.Object(
      {
        fri: t.Optional(OpeningTimeSchema),
        mon: t.Optional(OpeningTimeSchema),
        sat: t.Optional(OpeningTimeSchema),
        sun: t.Optional(OpeningTimeSchema),
        thu: t.Optional(OpeningTimeSchema),
        tue: t.Optional(OpeningTimeSchema),
        wed: t.Optional(OpeningTimeSchema),
      },
      { description: 'Opening times of the travel center, ordered by week day' },
    ),
  ),
  postCode: t.Optional(t.String({ description: 'Post code of travel center' })),
  type: t.Optional(
    t.UnionEnum(['Reisezentrum', 'Mobility Center'], {
      description: 'Type of travel center',
      default: undefined,
    }),
  ),
})

export const TravelCenterListSchema = t.Array(TravelCenterSchema)
