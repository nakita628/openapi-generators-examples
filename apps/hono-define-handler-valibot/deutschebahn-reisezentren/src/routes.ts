import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const ErrorSchema = v.partial(
  v.object({
    code: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    message: v.string(),
  }),
)

export type Error = v.InferOutput<typeof ErrorSchema>

export const OpeningTimeSchema = v.array(v.string())

export type OpeningTime = v.InferOutput<typeof OpeningTimeSchema>

export const TravelCenterSchema = v.partial(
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
)

export type TravelCenter = v.InferOutput<typeof TravelCenterSchema>

export const TravelCenterListSchema = v.array(TravelCenterSchema)

export type TravelCenterList = v.InferOutput<typeof TravelCenterListSchema>

export const getReisezentrenHandler = defineHandler({
  query: v.partial(v.object({ name: v.string() })),
  response: TravelCenterListSchema,
})

export const getReisezentrenLocLatLonHandler = defineHandler({
  param: v.object({
    lat: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({
        type: 'number',
        minimum: -3.4028234663852886e38,
        maximum: 3.4028234663852886e38,
      }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
      v.minValue(-3.4028234663852886e38),
      v.maxValue(3.4028234663852886e38),
    ),
    lon: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({
        type: 'number',
        minimum: -3.4028234663852886e38,
        maximum: 3.4028234663852886e38,
      }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
      v.minValue(-3.4028234663852886e38),
      v.maxValue(3.4028234663852886e38),
    ),
  }),
  response: TravelCenterSchema,
})

export const getReisezentrenLocLatLonDistHandler = defineHandler({
  param: v.object({
    lat: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({
        type: 'number',
        minimum: -3.4028234663852886e38,
        maximum: 3.4028234663852886e38,
      }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
      v.minValue(-3.4028234663852886e38),
      v.maxValue(3.4028234663852886e38),
    ),
    lon: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({
        type: 'number',
        minimum: -3.4028234663852886e38,
        maximum: 3.4028234663852886e38,
      }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
      v.minValue(-3.4028234663852886e38),
      v.maxValue(3.4028234663852886e38),
    ),
    dist: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({
        type: 'number',
        minimum: -3.4028234663852886e38,
        maximum: 3.4028234663852886e38,
      }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
      v.minValue(-3.4028234663852886e38),
      v.maxValue(3.4028234663852886e38),
    ),
  }),
  response: TravelCenterSchema,
})

export const getReisezentrenIdHandler = defineHandler({ param: v.object({ id: v.string() }) })
