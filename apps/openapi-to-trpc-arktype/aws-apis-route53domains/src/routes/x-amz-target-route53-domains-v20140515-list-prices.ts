import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListPricesResponseSchema, TldNameSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53DomainsV20140515ListPricesRouter = t.router({
  postXAmzTargetRoute53DomainsV20140515ListPrices: t.procedure
    .input(
      type({
        'MaxItems?': 'string',
        'Marker?': 'string',
        'Tld?': type(TldNameSchema).and(
          type('unknown').describe(
            '<p>The TLD for which you want to receive the pricing information. For example. <code>.net</code>.</p> <p>If a <code>Tld</code> value is not provided, a list of prices for all TLDs supported by Route 53 is returned.</p>',
          ),
        ),
      }),
    )
    .output(ListPricesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
