import * as z from 'zod'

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
  predictions?: z.infer<typeof PredictionSchema>[]
  predictionsCount?: number
  region: string
  shortname: string
  slug: string
  source: string
  type: string
}

export const GroundhogSchema: z.ZodType<GroundhogType> = z
  .object({
    active: z.union([z.literal(0), z.literal(1)]),
    city: z.string(),
    contact: z.string(),
    coordinates: z.string(),
    country: z.string(),
    currentPrediction: z.string(),
    description: z.string(),
    id: z.int().min(1),
    image: z.string(),
    isGroundhog: z.int().nonnegative().max(1),
    name: z.string(),
    predictions: z.array(z.lazy(() => PredictionSchema)).exactOptional(),
    predictionsCount: z
      .int()
      .min(1)
      .meta({ description: 'All predictions, excluding nulls.' })
      .exactOptional(),
    region: z.string(),
    shortname: z.string(),
    slug: z.string(),
    source: z.string(),
    type: z.string(),
  })
  .meta({ description: 'An animal that makes an annual prediction on Groundhog Day.' })
  .meta({ ref: 'Groundhog' })

export type Groundhog = z.infer<typeof GroundhogSchema>

type PredictionType = {
  details: string
  groundhog?: z.infer<typeof GroundhogSchema>
  shadow: number | null
  year: number
}

export const PredictionSchema: z.ZodType<PredictionType> = z
  .object({
    details: z.string(),
    groundhog: z.lazy(() => GroundhogSchema).exactOptional(),
    shadow: z.int().min(0).max(1).nullable(),
    year: z.int().min(1886),
  })
  .meta({ description: 'An annual prediction of an early spring or a longer winter.' })
  .meta({ ref: 'Prediction' })

export type Prediction = z.infer<typeof PredictionSchema>
