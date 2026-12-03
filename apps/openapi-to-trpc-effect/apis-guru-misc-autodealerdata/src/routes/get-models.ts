import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ModelRespSchema } from '../components'

const t = initTRPC.create()

export const getModelsRouter = t.router({
  getGetModels: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ jwt: Schema.String, brandName: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(ModelRespSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
