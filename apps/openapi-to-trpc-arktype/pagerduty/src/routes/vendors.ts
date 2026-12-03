import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { PaginationSchema, VendorSchema } from '../components'

const t = initTRPC.create()

export const vendorsRouter = t.router({
  getVendors: t.procedure
    .input(type({ 'limit?': 'number.integer', 'offset?': 'number.integer', 'total?': 'boolean' }))
    .output(type(PaginationSchema).and(type({ vendors: type(VendorSchema).array() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVendorsId: t.procedure
    .input(type({ id: 'string' }))
    .output(type({ vendor: type(VendorSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
