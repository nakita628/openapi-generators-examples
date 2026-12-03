import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const wamIpeRouter = t.router({
  getWamIpe: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          latitude: Schema.Number.annotate({ jsonSchemaExamples: [42] }),
          longitude: Schema.Number.annotate({ jsonSchemaExamples: [42] }),
          altitude: Schema.Number.annotate({ jsonSchemaExamples: [300] }),
          year: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [2020] }),
          month: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [5] }),
          day: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [23] }),
          hour: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [15] }),
          minute: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [10] }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          N2_density: Schema.optionalKey(
            Schema.Struct({
              units: Schema.optionalKey(Schema.String),
              value: Schema.optionalKey(Schema.Number),
            }).annotate({ description: 'Molecular nitrogen density in (/m3).\n' }),
          ),
          O2_density: Schema.optionalKey(
            Schema.Struct({
              units: Schema.optionalKey(Schema.String),
              value: Schema.optionalKey(Schema.Number),
            }).annotate({ description: 'Moleculary oxygen density in (/m3).\n' }),
          ),
          O_density: Schema.optionalKey(
            Schema.Struct({
              units: Schema.optionalKey(Schema.String),
              value: Schema.optionalKey(Schema.Number),
            }).annotate({ description: 'Oxygen atomic density in (/m3).\n' }),
          ),
          eastward_wind_neutral: Schema.optionalKey(
            Schema.Struct({
              units: Schema.optionalKey(Schema.String),
              value: Schema.optionalKey(Schema.Number),
            }).annotate({ description: 'Easterly component of neutral wind velocity in (m/s).\n' }),
          ),
          northward_wind_neutral: Schema.optionalKey(
            Schema.Struct({
              units: Schema.optionalKey(Schema.String),
              value: Schema.optionalKey(Schema.Number),
            }).annotate({
              description: 'Northerly component of neutral wind velocity in (m/s).\n',
            }),
          ),
          point: Schema.optionalKey(
            Schema.Struct({
              altitude: Schema.optionalKey(Schema.Number),
              latitude: Schema.optionalKey(Schema.Number),
              longitude: Schema.optionalKey(Schema.Number),
            }).annotate({ description: 'The given point in the request.' }),
          ),
          temp_neutral: Schema.optionalKey(
            Schema.Struct({
              units: Schema.optionalKey(Schema.String),
              value: Schema.optionalKey(Schema.Number),
            }).annotate({ description: 'Temperature of the atmosphere in (K).\n' }),
          ),
          total_mass_density: Schema.optionalKey(
            Schema.Struct({
              units: Schema.optionalKey(Schema.String),
              value: Schema.optionalKey(Schema.Number),
            }).annotate({ description: 'Total mass density (kg/m3).\n' }),
          ),
          upward_wind_neutral: Schema.optionalKey(
            Schema.Struct({
              units: Schema.optionalKey(Schema.String),
              value: Schema.optionalKey(Schema.Number),
            }).annotate({ description: 'Upward component of neutral wind velocity in (m/s).\n' }),
          ),
        }).annotate({
          jsonSchemaExamples: [
            {
              N2_density: { units: '/m3', value: 1.8508440362185578e25 },
              O2_density: { units: '/m3', value: 5.005040353829904e24 },
              O_density: { units: '/m3', value: 4279507561218048 },
              eastward_wind_neutral: { units: 'm/s', value: 0.15444904565811157 },
              northward_wind_neutral: { units: 'm/s', value: -9.831161499023438 },
              point: { altitude: 327.6, latitude: 30, longitude: 348 },
              temp_neutral: { units: 'K', value: 296.2078 },
              total_mass_density: { units: 'kg/m3', value: 4.124548465486878e-11 },
              upward_wind_neutral: { units: 'm/s', value: -0.00033221824560314417 },
            },
          ],
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
