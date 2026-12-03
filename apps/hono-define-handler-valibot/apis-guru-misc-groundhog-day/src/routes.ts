import { defineHandler } from 'hono/factory'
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
)

export type Groundhog = v.InferOutput<typeof GroundhogSchema>

type PredictionType = {
  details: string
  groundhog?: v.InferOutput<typeof GroundhogSchema> | undefined
  shadow: number | null
  year: number
}

export const PredictionSchema: v.GenericSchema<PredictionType> = v.pipe(
  v.object({
    details: v.string(),
    groundhog: v.optional(v.lazy(() => GroundhogSchema)),
    shadow: v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(1))),
    year: v.pipe(v.number(), v.integer(), v.minValue(1886)),
  }),
  v.description('An annual prediction of an early spring or a longer winter.'),
)

export type Prediction = v.InferOutput<typeof PredictionSchema>

export const getApiV1Handler = defineHandler({
  response: v.object({
    _links: v.optional(
      v.partial(
        v.object({
          groundhog: v.object({ href: v.string() }),
          groundhogs: v.object({ href: v.string() }),
          predictions: v.object({ href: v.string() }),
          self: v.object({ href: v.string() }),
          spec: v.object({ href: v.string() }),
        }),
      ),
    ),
    message: v.string(),
  }),
})

export const getApiV1GroundhogsHandler = defineHandler({
  query: v.partial(
    v.object({
      country: v.pipe(v.string(), v.metadata({ examples: ['Canada or USA'] })),
      isGroundhog: v.picklist(['1', '0', 'true', 'false']),
    }),
  ),
  response: v.partial(v.object({ groundhogs: v.array(GroundhogSchema) })),
})

export const getApiV1GroundhogsSlugHandler = defineHandler({
  param: v.object({ slug: v.string() }),
  response: v.partial(v.object({ groundhog: GroundhogSchema })),
})

export const getApiV1PredictionsHandler = defineHandler({
  query: v.partial(
    v.object({
      year: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1886 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1886),
      ),
    }),
  ),
  response: v.partial(v.object({ predictions: v.array(PredictionSchema) })),
})

export const getApiV1SpecHandler = defineHandler({})
