import * as v from 'valibot'

export const ErrorSchema = v.pipe(
  v.partial(
    v.object({
      code: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      message: v.string(),
    }),
  ),
  v.metadata({ ref: 'Error' }),
)

export type Error = v.InferOutput<typeof ErrorSchema>

export const OpeningTimeSchema = v.pipe(v.array(v.string()), v.metadata({ ref: 'OpeningTime' }))

export type OpeningTime = v.InferOutput<typeof OpeningTimeSchema>

export const TravelCenterSchema = v.pipe(
  v.partial(
    v.object({
      address: v.pipe(v.string(), v.description('Street address of travel center')),
      city: v.pipe(v.string(), v.description('City of travel center')),
      id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Identifying number')),
      lat: v.pipe(v.number(), v.description('Latitude of travel center location')),
      lon: v.pipe(v.number(), v.description('Longitude of travel center location')),
      name: v.pipe(v.string(), v.description('Name of travel center')),
      openingTimes: v.pipe(
        v.partial(
          v.object({
            fri: OpeningTimeSchema,
            mon: OpeningTimeSchema,
            sat: OpeningTimeSchema,
            sun: OpeningTimeSchema,
            thu: OpeningTimeSchema,
            tue: OpeningTimeSchema,
            wed: OpeningTimeSchema,
          }),
        ),
        v.description('Opening times of the travel center, ordered by week day'),
      ),
      postCode: v.pipe(v.string(), v.description('Post code of travel center')),
      type: v.pipe(
        v.picklist(['Reisezentrum', 'Mobility Center']),
        v.description('Type of travel center'),
      ),
    }),
  ),
  v.metadata({ ref: 'TravelCenter' }),
)

export type TravelCenter = v.InferOutput<typeof TravelCenterSchema>

export const TravelCenterListSchema = v.pipe(
  v.array(TravelCenterSchema),
  v.metadata({ ref: 'TravelCenterList' }),
)

export type TravelCenterList = v.InferOutput<typeof TravelCenterListSchema>
