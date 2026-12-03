import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { FluxSchema } from '../components'

const t = initTRPC.create()

export const trappedRouter = t.router({
  getTrappedFluxMean: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          model: Schema.Literals(['AE9', 'AP9', 'SPME', 'SPMH', 'SPMHE', 'SPMO']).annotate({
            jsonSchemaExamples: ['AE9'],
          }),
          coord_sys: Schema.Literals(['GDZ', 'GEO', 'GEI']).annotate({
            jsonSchemaExamples: ['GEI'],
          }),
          coord_units: Schema.Literals(['KM', 'RE']).annotate({ jsonSchemaExamples: ['KM'] }),
          coord1: Schema.Number.annotate({ jsonSchemaExamples: [3216.6] }),
          coord2: Schema.Number.annotate({ jsonSchemaExamples: [35426] }),
          coord3: Schema.Number.annotate({ jsonSchemaExamples: [603.4] }),
          year: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [2017] }),
          month: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
          day: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
          hour: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: ['0'] }),
          minute: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: ['0'] }),
          second: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: ['0'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FluxSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTrappedFluxPercentile: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          model: Schema.Literals(['AE9', 'AP9', 'SPME', 'SPMH', 'SPMHE', 'SPMO']).annotate({
            jsonSchemaExamples: ['AE9'],
          }),
          coord_sys: Schema.Literals(['GDZ', 'GEO', 'GEI']).annotate({
            jsonSchemaExamples: ['GEI'],
          }),
          coord_units: Schema.Literals(['KM', 'RE']).annotate({ jsonSchemaExamples: ['KM'] }),
          coord1: Schema.Number.annotate({ jsonSchemaExamples: [3216.6] }),
          coord2: Schema.Number.annotate({ jsonSchemaExamples: [35426] }),
          coord3: Schema.Number.annotate({ jsonSchemaExamples: [603.4] }),
          year: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [2017] }),
          month: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
          day: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
          hour: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: ['0'] }),
          minute: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: ['0'] }),
          second: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: ['0'] }),
          percentile: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [50] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FluxSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
