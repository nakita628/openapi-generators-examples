import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { SIMCardOrderPreviewSchema } from '../components'

const t = initTRPC.create()

export const simCardOrderPreviewRouter = t.router({
  postSimCardOrderPreview: t.procedure
    .input(
      type({
        address_id: type('string').describe('Uniquely identifies the address for the order.'),
        quantity: type('number.integer >= 1').describe(
          'The amount of SIM cards that the user would like to purchase in the SIM card order.',
        ),
      }),
    )
    .output(type({ 'data?': SIMCardOrderPreviewSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
