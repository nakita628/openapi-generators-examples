import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ServiceInstanceSchema, ServiceInstancesCollectionSchema } from '../components'

const t = initTRPC.create()

export const serviceInstancesRouter = t.router({
  getServiceInstances: t.procedure
    .input(
      type({
        'limit?': 'number.integer >= 1 & number.integer <= 1000',
        'offset?': 'number.integer >= 0',
        'filter?': type({}),
        'sort_by?': type({}),
      }),
    )
    .output(ServiceInstancesCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServiceInstancesId: t.procedure
    .input(type({ id: type('string').and(/^\d+$/) }))
    .output(ServiceInstanceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
