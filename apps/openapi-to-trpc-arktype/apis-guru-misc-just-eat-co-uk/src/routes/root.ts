import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const rootRouter = t.router({
  postTenantOrdersOrderIdQueriesAttempteddelivery: t.procedure
    .input(
      type({
        tenant: 'string',
        orderId: 'string',
        'ReasonCode?': type("'problem_with_address' | 'no_answer'").describe(
          'The reason the attempted delivery event was created',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTenantOrdersOrderIdQueriesAttempteddeliveryResolutionRedeliverorder: t.procedure
    .input(
      type({
        tenant: 'string',
        orderId: 'string',
        'NewDueDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Updated due date for delivery of the order'),
        'Status?': type("'driver_at_address' | 'repreparing'").describe(
          'The current status of the order',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
