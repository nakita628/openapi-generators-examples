import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DealerSchema } from '../components'

const t = initTRPC.create()

export const dealerRouter = t.router({
  getDealerCarUkId: t.procedure
    .input(type({ 'api_key?': 'string', id: 'string', 'provider?': 'boolean' }))
    .output(DealerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDealerCarId: t.procedure
    .input(type({ 'api_key?': 'string', id: 'string', 'provider?': 'boolean' }))
    .output(DealerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDealerHeavyEquipmentId: t.procedure
    .input(type({ 'api_key?': 'string', id: 'string', 'provider?': 'boolean' }))
    .output(DealerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDealerMotorcycleId: t.procedure
    .input(type({ 'api_key?': 'string', id: 'string', 'provider?': 'boolean' }))
    .output(DealerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDealerRvId: t.procedure
    .input(type({ 'api_key?': 'string', id: 'string', 'provider?': 'boolean' }))
    .output(DealerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
