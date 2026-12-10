import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ServiceOfferingNodeSchema, ServiceOfferingNodesCollectionSchema } from '../components'

const t = initTRPC.create()

export const serviceOfferingNodesRouter = t.router({
  getServiceOfferingNodes: t.procedure
    .input(
      type({
        'limit?': 'number.integer >= 1 & number.integer <= 1000',
        'offset?': 'number.integer >= 0',
        'filter?': type({}),
        'sort_by?': type({}),
      }),
    )
    .output(ServiceOfferingNodesCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServiceOfferingNodesId: t.procedure
    .input(type({ id: type('string').and(/^\d+$/) }))
    .output(ServiceOfferingNodeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
