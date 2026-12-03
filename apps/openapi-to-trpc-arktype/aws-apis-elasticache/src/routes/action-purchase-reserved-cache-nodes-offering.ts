import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { TagSchema } from '../components'

const t = initTRPC.create()

export const ActionPurchaseReservedCacheNodesOfferingRouter = t.router({
  getActionPurchaseReservedCacheNodesOffering: t.procedure
    .input(
      type({
        ReservedCacheNodesOfferingId: 'string',
        'ReservedCacheNodeId?': 'string',
        'CacheNodeCount?': 'number.integer',
        'Tags?': type(type(TagSchema).and('unknown')).array(),
        Action: "'PurchaseReservedCacheNodesOffering'",
        Version: "'2015-02-02'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionPurchaseReservedCacheNodesOffering: t.procedure
    .input(type({ Action: "'PurchaseReservedCacheNodesOffering'", Version: "'2015-02-02'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
