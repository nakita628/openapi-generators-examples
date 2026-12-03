import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionGetEndpointAttributesRouter = t.router({
  getActionGetEndpointAttributes: t.procedure
    .input(
      type({ EndpointArn: 'string', Action: "'GetEndpointAttributes'", Version: "'2010-03-31'" }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetEndpointAttributes: t.procedure
    .input(type({ Action: "'GetEndpointAttributes'", Version: "'2010-03-31'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
