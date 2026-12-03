import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { EndpointGetAppsIDSchema, EndpointGetAppsSchema } from '../components'

const t = initTRPC.create()

export const appsRouter = t.router({
  getApps: t.procedure
    .input(
      type({
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(EndpointGetAppsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsID: t.procedure
    .input(
      type({
        ID: type(
          type(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
          ).array(),
        ).and(type('unknown[] <= 100')),
      }),
    )
    .output(EndpointGetAppsIDSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
