import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { BrandListSchema, BrandSchema } from '../components'

const t = initTRPC.create()

export const brandsRouter = t.router({
  getBrands: t.procedure.output(BrandListSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getBrandsId: t.procedure
    .input(type({ id: 'string' }))
    .output(BrandSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
