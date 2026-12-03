import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { BrandRespSchema } from '../components'

const t = initTRPC.create()

export const getBrandsRouter = t.router({
  getGetBrands: t.procedure
    .input(type({ jwt: 'string' }))
    .output(BrandRespSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
