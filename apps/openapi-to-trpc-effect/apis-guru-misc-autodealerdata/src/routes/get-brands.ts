import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { BrandRespSchema } from '../components'

const t = initTRPC.create()

export const getBrandsRouter = t.router({
  getGetBrands: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ jwt: Schema.String })))
    .output(Schema.toStandardSchemaV1(BrandRespSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
