import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AnomalySchema, HeightSchema } from '../components'

const t = initTRPC.create()

export const egm2008Router = t.router({
  getEgm2008GeoidHeight: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          latitude: Schema.Number.annotate({ jsonSchemaExamples: [-45] }),
          longitude: Schema.Number.annotate({ jsonSchemaExamples: [45] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HeightSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEgm2008GravityAnomaly: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          latitude: Schema.Number.annotate({ jsonSchemaExamples: [-45] }),
          longitude: Schema.Number.annotate({ jsonSchemaExamples: [45] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AnomalySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
