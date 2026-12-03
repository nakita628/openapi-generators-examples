import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { StringSchema } from '../components'

const t = initTRPC.create()

export const ActionSetEndpointAttributesRouter = t.router({
  getActionSetEndpointAttributes: t.procedure
    .input(
      type({
        EndpointArn: 'string',
        Attributes: type({ '[string]': StringSchema }),
        Action: "'SetEndpointAttributes'",
        Version: "'2010-03-31'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionSetEndpointAttributes: t.procedure
    .input(type({ Action: "'SetEndpointAttributes'", Version: "'2010-03-31'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
