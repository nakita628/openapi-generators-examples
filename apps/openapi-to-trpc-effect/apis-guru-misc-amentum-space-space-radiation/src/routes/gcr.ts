import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { FluxAtEnergySchema } from '../components'

const t = initTRPC.create()

export const gcrRouter = t.router({
  getGcrFluxDlr: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          year: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [2017] }),
          month: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
          day: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
          z: Schema.Number.annotate({ jsonSchemaExamples: [6] }),
          energy: Schema.Number.annotate({ jsonSchemaExamples: [100] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FluxAtEnergySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
