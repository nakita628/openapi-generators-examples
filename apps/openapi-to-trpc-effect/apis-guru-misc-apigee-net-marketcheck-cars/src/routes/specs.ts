import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { SpecsAutoCompleteResponseSchema } from '../components'

const t = initTRPC.create()

export const specsRouter = t.router({
  getSpecsCarAutoComplete: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          api_key: Schema.optionalKey(Schema.String),
          field: Schema.Literals([
            'make',
            'model',
            'trim',
            'body_type',
            'body_subtype',
            'vehicle_type',
            'transmission',
            'drivetrain',
            'fuel_type',
            'engine',
            'engine_size',
            'engine_block',
          ]),
          input: Schema.String,
          year: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 4, {
                expected: 'a string of at least 4 characters',
              }),
            ),
          ),
          make: Schema.optionalKey(Schema.String),
          model: Schema.optionalKey(Schema.String),
          trim: Schema.optionalKey(Schema.String),
          body_type: Schema.optionalKey(Schema.String),
          body_subtype: Schema.optionalKey(Schema.String),
          vehicle_type: Schema.optionalKey(Schema.String),
          transmission: Schema.optionalKey(Schema.String),
          drivetrain: Schema.optionalKey(Schema.String),
          fuel_type: Schema.optionalKey(Schema.String),
          engine: Schema.optionalKey(Schema.String),
          engine_size: Schema.optionalKey(Schema.String),
          engine_block: Schema.optionalKey(Schema.String),
          ignore_case: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          facet_min_count: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(1))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SpecsAutoCompleteResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpecsCarTerms: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          api_key: Schema.optionalKey(Schema.String),
          field: Schema.String,
          year: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 4, {
                expected: 'a string of at least 4 characters',
              }),
            ),
          ),
          make: Schema.optionalKey(Schema.String),
          model: Schema.optionalKey(Schema.String),
          trim: Schema.optionalKey(Schema.String),
          body_type: Schema.optionalKey(Schema.String),
          body_subtype: Schema.optionalKey(Schema.String),
          vehicle_type: Schema.optionalKey(Schema.String),
          transmission: Schema.optionalKey(Schema.String),
          drivetrain: Schema.optionalKey(Schema.String),
          fuel_type: Schema.optionalKey(Schema.String),
          engine: Schema.optionalKey(Schema.String),
          engine_size: Schema.optionalKey(Schema.String),
          engine_block: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SpecsAutoCompleteResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
