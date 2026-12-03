import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const jb2008Router = t.router({
  getJb2008: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          year: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [2020] }),
          month: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [5] }),
          day: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [23] }),
          altitude: Schema.Number.annotate({ jsonSchemaExamples: [300] }),
          geodetic_latitude: Schema.Number.annotate({ jsonSchemaExamples: [42] }),
          geodetic_longitude: Schema.Number.annotate({ jsonSchemaExamples: [42] }),
          utc: Schema.Number.annotate({ jsonSchemaExamples: [2] }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          at_alt_temp: Schema.optionalKey(
            Schema.Struct({
              units: Schema.optionalKey(Schema.String),
              value: Schema.optionalKey(Schema.Number),
            }),
          ),
          exospheric_temp: Schema.optionalKey(
            Schema.Struct({
              units: Schema.optionalKey(Schema.String),
              value: Schema.optionalKey(Schema.Number),
            }),
          ),
          total_mass_density: Schema.optionalKey(
            Schema.Struct({
              units: Schema.optionalKey(Schema.String),
              value: Schema.optionalKey(Schema.Number),
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
