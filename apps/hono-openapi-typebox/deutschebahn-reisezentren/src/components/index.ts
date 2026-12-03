import { Type, type Static } from 'typebox'

export const ErrorSchema = Type.Object(
  { code: Type.Optional(Type.Integer()), message: Type.Optional(Type.String()) },
  { ref: 'Error' },
)

export type Error = Static<typeof ErrorSchema>

export const OpeningTimeSchema = Type.Array(Type.String(), { ref: 'OpeningTime' })

export type OpeningTime = Static<typeof OpeningTimeSchema>

export const TravelCenterSchema = Type.Object(
  {
    address: Type.Optional(Type.String({ description: 'Street address of travel center' })),
    city: Type.Optional(Type.String({ description: 'City of travel center' })),
    id: Type.Optional(Type.Integer({ description: 'Identifying number' })),
    lat: Type.Optional(Type.Number({ description: 'Latitude of travel center location' })),
    lon: Type.Optional(Type.Number({ description: 'Longitude of travel center location' })),
    name: Type.Optional(Type.String({ description: 'Name of travel center' })),
    openingTimes: Type.Optional(
      Type.Object(
        {
          fri: Type.Optional(OpeningTimeSchema),
          mon: Type.Optional(OpeningTimeSchema),
          sat: Type.Optional(OpeningTimeSchema),
          sun: Type.Optional(OpeningTimeSchema),
          thu: Type.Optional(OpeningTimeSchema),
          tue: Type.Optional(OpeningTimeSchema),
          wed: Type.Optional(OpeningTimeSchema),
        },
        { description: 'Opening times of the travel center, ordered by week day' },
      ),
    ),
    postCode: Type.Optional(Type.String({ description: 'Post code of travel center' })),
    type: Type.Optional(
      Type.Union([Type.Literal('Reisezentrum'), Type.Literal('Mobility Center')], {
        description: 'Type of travel center',
      }),
    ),
  },
  { ref: 'TravelCenter' },
)

export type TravelCenter = Static<typeof TravelCenterSchema>

export const TravelCenterListSchema = Type.Array(TravelCenterSchema, { ref: 'TravelCenterList' })

export type TravelCenterList = Static<typeof TravelCenterListSchema>
