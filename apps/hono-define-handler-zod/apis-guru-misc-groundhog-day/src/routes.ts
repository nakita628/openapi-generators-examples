import { defineHandler } from 'hono/factory'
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

export type Prediction = z.infer<typeof PredictionSchema>

export const getApiV1Handler = defineHandler({
  response: z.object({
    _links: z
      .object({
        groundhog: z.object({ href: z.string() }).exactOptional(),
        groundhogs: z.object({ href: z.string() }).exactOptional(),
        predictions: z.object({ href: z.string() }).exactOptional(),
        self: z.object({ href: z.string() }).exactOptional(),
        spec: z.object({ href: z.string() }).exactOptional(),
      })
      .exactOptional(),
    message: z.string(),
  }),
})

export const getApiV1GroundhogsHandler = defineHandler({
  query: z.object({
    country: z
      .string()
      .meta({ examples: ['Canada or USA'] })
      .exactOptional(),
    isGroundhog: z.enum(['1', '0', 'true', 'false']).exactOptional(),
  }),
  response: z.object({ groundhogs: z.array(GroundhogSchema).exactOptional() }),
})

export const getApiV1GroundhogsSlugHandler = defineHandler({
  param: z.object({ slug: z.string() }),
  response: z.object({ groundhog: GroundhogSchema.exactOptional() }),
})

export const getApiV1PredictionsHandler = defineHandler({
  query: z.object({
    year: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1886),
      )
      .exactOptional(),
  }),
  response: z.object({ predictions: z.array(PredictionSchema).exactOptional() }),
})

export const getApiV1SpecHandler = defineHandler({})
