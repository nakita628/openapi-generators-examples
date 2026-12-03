import * as v from 'valibot'

type GroundhogType = {
  active: 0 | 1
  city: string
  contact: string
  coordinates: string
  country: string
  currentPrediction: string
  description: string
  id: number
  image: string
  isGroundhog: number
  name: string
  predictions?: v.InferOutput<typeof PredictionSchema>[] | undefined
  predictionsCount?: number | undefined
  region: string
  shortname: string
  slug: string
  source: string
  type: string
}

export const GroundhogSchema: v.GenericSchema<GroundhogType> = v.pipe(
  v.pipe(
    v.object({
      active: v.union([v.literal(0), v.literal(1)]),
      city: v.string(),
      contact: v.string(),
      coordinates: v.string(),
      country: v.string(),
      currentPrediction: v.string(),
      description: v.string(),
      id: v.pipe(v.number(), v.integer(), v.minValue(1)),
      image: v.string(),
      isGroundhog: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(1)),
      name: v.string(),
      predictions: v.optional(v.array(v.lazy(() => PredictionSchema))),
      predictionsCount: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description('All predictions, excluding nulls.'),
        ),
      ),
      region: v.string(),
      shortname: v.string(),
      slug: v.string(),
      source: v.string(),
      type: v.string(),
    }),
    v.description('An animal that makes an annual prediction on Groundhog Day.'),
  ),
  v.metadata({ ref: 'Groundhog' }),
)

export type Groundhog = v.InferOutput<typeof GroundhogSchema>

type PredictionType = {
  details: string
  groundhog?: v.InferOutput<typeof GroundhogSchema> | undefined
  shadow: number | null
  year: number
}

export const PredictionSchema: v.GenericSchema<PredictionType> = v.pipe(
  v.pipe(
    v.object({
      details: v.string(),
      groundhog: v.optional(v.lazy(() => GroundhogSchema)),
      shadow: v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(1))),
      year: v.pipe(v.number(), v.integer(), v.minValue(1886)),
    }),
    v.description('An annual prediction of an early spring or a longer winter.'),
  ),
  v.metadata({ ref: 'Prediction' }),
)

export type Prediction = v.InferOutput<typeof PredictionSchema>
