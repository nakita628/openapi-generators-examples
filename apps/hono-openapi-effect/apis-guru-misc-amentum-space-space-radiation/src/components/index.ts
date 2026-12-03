import { resolver } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'

export const FluxSchema = Schema.Struct({
  energies: Schema.optionalKey(
    Schema.Struct({
      data: Schema.optionalKey(Schema.Array(Schema.Number)),
      units: Schema.optionalKey(Schema.String),
    }).annotate({
      description:
        'Particle energies at which omnidirectional flux values are calculated, and their units.\n',
    }),
  ),
  flux: Schema.optionalKey(
    Schema.Struct({
      data: Schema.optionalKey(Schema.Array(Schema.Number)),
      units: Schema.optionalKey(Schema.String),
    }).annotate({ description: 'Corresponding omnidirectional flux values, and their units.\n' }),
  ),
}).annotate({ identifier: 'Flux' })

export type Flux = Schema.Schema.Type<typeof FluxSchema>

export const FluxAtEnergySchema = Schema.Struct({
  flux: Schema.optionalKey(
    Schema.Struct({
      units: Schema.optionalKey(Schema.String),
      value: Schema.optionalKey(Schema.Number),
    }).annotate({ description: 'Particle flux value and units.\n' }),
  ),
}).annotate({ identifier: 'FluxAtEnergy' })

export type FluxAtEnergy = Schema.Schema.Type<typeof FluxAtEnergySchema>

export const Coord1ParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
      .pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      )
      .annotate({ jsonSchemaExamples: [3216.6] }),
  ),
)
export const Coord2ParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
      .pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      )
      .annotate({ jsonSchemaExamples: [35426] }),
  ),
)
export const Coord3ParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
      .pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      )
      .annotate({ jsonSchemaExamples: [603.4] }),
  ),
)
export const CoordSystemParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Literals(['GDZ', 'GEO', 'GEI']).annotate({ jsonSchemaExamples: ['GEI'] }),
  ),
)
export const CoordUnitsParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.Literals(['KM', 'RE']).annotate({ jsonSchemaExamples: ['KM'] })),
)
export const DateParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
      Schema.decodeTo(
        Schema.Finite,
        SchemaTransformation.transform({
          decode: (input) => Number(input),
          encode: (output) => String(output),
        }),
      ),
    ),
  ),
)
export const DayParamsSchema = resolver(
  Schema.toStandardSchemaV1(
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
      .check(Schema.isInt())
      .annotate({ jsonSchemaExamples: [1] }),
  ),
)
export const EnergyParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
      .pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      )
      .annotate({ jsonSchemaExamples: [100] }),
  ),
)
export const HourParamsSchema = resolver(
  Schema.toStandardSchemaV1(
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
      .check(Schema.isInt())
      .annotate({ jsonSchemaExamples: ['0'] }),
  ),
)
export const MinuteParamsSchema = resolver(
  Schema.toStandardSchemaV1(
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
      .check(Schema.isInt())
      .annotate({ jsonSchemaExamples: ['0'] }),
  ),
)
export const ModelParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Literals(['AE9', 'AP9', 'SPME', 'SPMH', 'SPMHE', 'SPMO']).annotate({
      jsonSchemaExamples: ['AE9'],
    }),
  ),
)
export const MonthParamsSchema = resolver(
  Schema.toStandardSchemaV1(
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
      .check(Schema.isInt())
      .annotate({ jsonSchemaExamples: [1] }),
  ),
)
export const PercentileParamsSchema = resolver(
  Schema.toStandardSchemaV1(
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
      .check(Schema.isInt())
      .annotate({ jsonSchemaExamples: [50] }),
  ),
)
export const SecondParamsSchema = resolver(
  Schema.toStandardSchemaV1(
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
      .check(Schema.isInt())
      .annotate({ jsonSchemaExamples: ['0'] }),
  ),
)
export const YearParamsSchema = resolver(
  Schema.toStandardSchemaV1(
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
      .check(Schema.isInt())
      .annotate({ jsonSchemaExamples: [2017] }),
  ),
)
export const ZParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
      .pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      )
      .annotate({ jsonSchemaExamples: [6] }),
  ),
)
