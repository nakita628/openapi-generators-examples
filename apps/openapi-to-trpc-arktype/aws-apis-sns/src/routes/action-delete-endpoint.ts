import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDeleteEndpointRouter = t.router({
  getActionDeleteEndpoint: t.procedure
    .input(type({ EndpointArn: 'string', Action: "'DeleteEndpoint'", Version: "'2010-03-31'" }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteEndpoint: t.procedure
    .input(type({ Action: "'DeleteEndpoint'", Version: "'2010-03-31'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
