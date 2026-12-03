import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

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
}).annotate({ description: 'An animal that makes an annual prediction on Groundhog Day.' })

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
}).annotate({ description: 'An annual prediction of an early spring or a longer winter.' })

export type Prediction = Schema.Schema.Type<typeof PredictionSchema>

export const getApiV1Handler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      _links: Schema.optionalKey(
        Schema.Struct({
          groundhog: Schema.optionalKey(Schema.Struct({ href: Schema.String })),
          groundhogs: Schema.optionalKey(Schema.Struct({ href: Schema.String })),
          predictions: Schema.optionalKey(Schema.Struct({ href: Schema.String })),
          self: Schema.optionalKey(Schema.Struct({ href: Schema.String })),
          spec: Schema.optionalKey(Schema.Struct({ href: Schema.String })),
        }),
      ),
      message: Schema.String,
    }),
  ),
})

export const getApiV1GroundhogsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      country: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['Canada or USA'] }),
      ),
      isGroundhog: Schema.optionalKey(Schema.Literals(['1', '0', 'true', 'false'])),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ groundhogs: Schema.optionalKey(Schema.Array(GroundhogSchema)) }),
  ),
})

export const getApiV1GroundhogsSlugHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ slug: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ groundhog: Schema.optionalKey(GroundhogSchema) }),
  ),
})

export const getApiV1PredictionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      year: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1886)),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ predictions: Schema.optionalKey(Schema.Array(PredictionSchema)) }),
  ),
})

export const getApiV1SpecHandler = defineHandler({})
