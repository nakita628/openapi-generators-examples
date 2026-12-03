import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const routeRouter = t.router({
  getRouteAmbientDose: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          origin: Schema.String.annotate({ jsonSchemaExamples: ['YSSY'] }),
          destination: Schema.String.annotate({ jsonSchemaExamples: ['33.94250107,-118.4079971'] }),
          altitude: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [10.1] })),
          duration: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [5] })),
          initial_altitude: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [0] })),
          cruising_altitudes: Schema.optionalKey(
            Schema.Array(Schema.Number).annotate({ jsonSchemaExamples: [[10, 15]] }),
          ),
          climb_times: Schema.optionalKey(
            Schema.Array(Schema.Number).annotate({ jsonSchemaExamples: [[0.1, 0.5]] }),
          ),
          cruising_times: Schema.optionalKey(
            Schema.Array(Schema.Number).annotate({ jsonSchemaExamples: [[1, 2]] }),
          ),
          descent_time: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [0.5] })),
          final_altitude: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [0] })),
          year: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [2019] }),
          month: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [5] }),
          day: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [21] }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dose: Schema.optionalKey(
            Schema.Struct({
              date: Schema.optionalKey(Schema.String),
              destination: Schema.optionalKey(Schema.String),
              origin: Schema.optionalKey(Schema.String),
              units: Schema.optionalKey(Schema.String),
              value: Schema.optionalKey(Schema.Number),
            }),
          ),
        }).annotate({
          jsonSchemaExamples: [
            {
              dose: {
                date: '21/05/2019',
                destination: '33.94250107,-118.4079971',
                origin: 'YSSY',
                units: 'uSv',
                value: 10.911498908287665,
              },
            },
          ],
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRouteEffectiveDose: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          origin: Schema.String.annotate({ jsonSchemaExamples: ['YSSY'] }),
          destination: Schema.String.annotate({ jsonSchemaExamples: ['33.94250107,-118.4079971'] }),
          altitude: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [10.1] })),
          duration: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [5] })),
          initial_altitude: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [0] })),
          cruising_altitudes: Schema.optionalKey(
            Schema.Array(Schema.Number).annotate({ jsonSchemaExamples: [[10, 15]] }),
          ),
          climb_times: Schema.optionalKey(
            Schema.Array(Schema.Number).annotate({ jsonSchemaExamples: [[0.1, 0.5]] }),
          ),
          cruising_times: Schema.optionalKey(
            Schema.Array(Schema.Number).annotate({ jsonSchemaExamples: [[1, 2]] }),
          ),
          descent_time: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [0.5] })),
          final_altitude: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [0] })),
          year: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [2019] }),
          month: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [5] }),
          day: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [21] }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dose: Schema.optionalKey(
            Schema.Struct({
              date: Schema.optionalKey(Schema.String),
              destination: Schema.optionalKey(Schema.String),
              origin: Schema.optionalKey(Schema.String),
              units: Schema.optionalKey(Schema.String),
              value: Schema.optionalKey(Schema.Number),
            }),
          ),
        }).annotate({
          jsonSchemaExamples: [
            {
              dose: {
                date: '21/05/2019',
                destination: '33.94250107,-118.4079971',
                origin: 'YSSY',
                units: 'uSv',
                value: 9.90406659800017,
              },
            },
          ],
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
