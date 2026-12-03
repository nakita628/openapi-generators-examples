import { Schema } from 'effect'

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
  predictions?: readonly Schema.Schema.Type<typeof PredictionSchema>[]
  predictionsCount?: number
  region: string
  shortname: string
  slug: string
  source: string
  type: string
}

export const GroundhogSchema: Schema.Codec<GroundhogType, unknown> = Schema.Struct({
  active: Schema.Literals([0, 1]),
  city: Schema.String,
  contact: Schema.String,
  coordinates: Schema.String,
  country: Schema.String,
  currentPrediction: Schema.String,
  description: Schema.String,
  id: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
  image: Schema.String,
  isGroundhog: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(1),
  ),
  name: Schema.String,
  predictions: Schema.optionalKey(Schema.Array(Schema.suspend(() => PredictionSchema))),
  predictionsCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
      description: 'All predictions, excluding nulls.',
    }),
  ),
  region: Schema.String,
  shortname: Schema.String,
  slug: Schema.String,
  source: Schema.String,
  type: Schema.String,
})
  .annotate({ description: 'An animal that makes an annual prediction on Groundhog Day.' })
  .annotate({ identifier: 'Groundhog' })

export type Groundhog = Schema.Schema.Type<typeof GroundhogSchema>

type PredictionType = {
  details: string
  groundhog?: Schema.Schema.Type<typeof GroundhogSchema>
  shadow: number | null
  year: number
}

export const PredictionSchema: Schema.Codec<PredictionType, unknown> = Schema.Struct({
  details: Schema.String,
  groundhog: Schema.optionalKey(Schema.suspend(() => GroundhogSchema)),
  shadow: Schema.NullOr(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(1),
    ),
  ),
  year: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1886)),
})
  .annotate({ description: 'An annual prediction of an early spring or a longer winter.' })
  .annotate({ identifier: 'Prediction' })

export type Prediction = Schema.Schema.Type<typeof PredictionSchema>
