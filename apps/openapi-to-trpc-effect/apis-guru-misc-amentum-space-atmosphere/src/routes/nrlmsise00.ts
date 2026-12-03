import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const nrlmsise00Router = t.router({
  getNrlmsise00: t.procedure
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
          f107a: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [120] })),
          f107: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [120] })),
          ap: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [30] })),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Ar_density: Schema.optionalKey(
            Schema.Struct({
              units: Schema.optionalKey(Schema.String),
              value: Schema.optionalKey(Schema.Number),
            }),
          ),
          H_density: Schema.optionalKey(
            Schema.Struct({
              units: Schema.optionalKey(Schema.String),
              value: Schema.optionalKey(Schema.Number),
            }),
          ),
          He_density: Schema.optionalKey(
            Schema.Struct({
              units: Schema.optionalKey(Schema.String),
              value: Schema.optionalKey(Schema.Number),
            }),
          ),
          N2_density: Schema.optionalKey(
            Schema.Struct({
              units: Schema.optionalKey(Schema.String),
              value: Schema.optionalKey(Schema.Number),
            }),
          ),
          N_density: Schema.optionalKey(
            Schema.Struct({
              units: Schema.optionalKey(Schema.String),
              value: Schema.optionalKey(Schema.Number),
            }),
          ),
          O2_density: Schema.optionalKey(
            Schema.Struct({
              units: Schema.optionalKey(Schema.String),
              value: Schema.optionalKey(Schema.Number),
            }),
          ),
          O_density: Schema.optionalKey(
            Schema.Struct({
              units: Schema.optionalKey(Schema.String),
              value: Schema.optionalKey(Schema.Number),
            }),
          ),
          anomalous_O_density: Schema.optionalKey(
            Schema.Struct({
              units: Schema.optionalKey(Schema.String),
              value: Schema.optionalKey(Schema.Number),
            }),
          ),
          ap: Schema.optionalKey(Schema.Struct({ value: Schema.optionalKey(Schema.Number) })),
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
          f107: Schema.optionalKey(
            Schema.Struct({
              units: Schema.optionalKey(Schema.String),
              value: Schema.optionalKey(Schema.Number),
            }),
          ),
          f107a: Schema.optionalKey(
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
