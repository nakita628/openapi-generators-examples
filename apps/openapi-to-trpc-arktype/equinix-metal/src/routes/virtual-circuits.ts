import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { EventSchema, VirtualCircuitSchema, VirtualCircuitUpdateInputSchema } from '../components'

const t = initTRPC.create()

export const virtualCircuitsRouter = t.router({
  getVirtualCircuitsIdEvents: t.procedure
    .input(
      type({
        id: 'string.uuid',
        'include?': 'string[]',
        'exclude?': 'string[]',
        'page?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100000',
        'per_page?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
      }),
    )
    .output(EventSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVirtualCircuitsId: t.procedure
    .input(type({ id: 'string.uuid', 'include?': 'string[]', 'exclude?': 'string[]' }))
    .output(VirtualCircuitSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putVirtualCircuitsId: t.procedure
    .input(
      type({
        id: 'string.uuid',
        'include?': 'string[]',
        'exclude?': 'string[]',
        body: VirtualCircuitUpdateInputSchema,
      }),
    )
    .output(VirtualCircuitSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVirtualCircuitsId: t.procedure
    .input(type({ id: 'string.uuid', 'include?': 'string[]', 'exclude?': 'string[]' }))
    .output(VirtualCircuitSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
