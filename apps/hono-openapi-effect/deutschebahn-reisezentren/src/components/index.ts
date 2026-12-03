import { Schema } from 'effect'

export const ErrorSchema = Schema.Struct({
  code: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  message: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'Error' })

export type Error = Schema.Schema.Type<typeof ErrorSchema>

export const OpeningTimeSchema = Schema.Array(Schema.String).annotate({ identifier: 'OpeningTime' })

export type OpeningTime = Schema.Schema.Type<typeof OpeningTimeSchema>

export const TravelCenterSchema = Schema.Struct({
  address: Schema.optionalKey(
    Schema.String.annotate({ description: 'Street address of travel center' }),
  ),
  city: Schema.optionalKey(Schema.String.annotate({ description: 'City of travel center' })),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Identifying number' }),
  ),
  lat: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Latitude of travel center location' }),
  ),
  lon: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Longitude of travel center location' }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of travel center' })),
  openingTimes: Schema.optionalKey(
    Schema.Struct({
      fri: Schema.optionalKey(OpeningTimeSchema),
      mon: Schema.optionalKey(OpeningTimeSchema),
      sat: Schema.optionalKey(OpeningTimeSchema),
      sun: Schema.optionalKey(OpeningTimeSchema),
      thu: Schema.optionalKey(OpeningTimeSchema),
      tue: Schema.optionalKey(OpeningTimeSchema),
      wed: Schema.optionalKey(OpeningTimeSchema),
    }).annotate({ description: 'Opening times of the travel center, ordered by week day' }),
  ),
  postCode: Schema.optionalKey(
    Schema.String.annotate({ description: 'Post code of travel center' }),
  ),
  type: Schema.optionalKey(
    Schema.Literals(['Reisezentrum', 'Mobility Center']).annotate({
      description: 'Type of travel center',
    }),
  ),
}).annotate({ identifier: 'TravelCenter' })

export type TravelCenter = Schema.Schema.Type<typeof TravelCenterSchema>

export const TravelCenterListSchema = Schema.Array(TravelCenterSchema).annotate({
  identifier: 'TravelCenterList',
})

export type TravelCenterList = Schema.Schema.Type<typeof TravelCenterListSchema>
