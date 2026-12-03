import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { OrderExecutionModeEnumSchema, OrderSchema, OrdersPaginatedSchema } from '../components'

const t = initTRPC.create()

export const ordersRouter = t.router({
  getOrders: t.procedure
    .input(
      type({
        'page?': 'number.integer',
        'per_page?': 'number.integer',
        'status[]?': type("'created' | 'executed' | 'failed'").array(),
        'order_type[]?': type(
          "'subscription_creation' | 'subscription_amendment' | 'one_off'",
        ).array(),
        'execution_mode[]?': type("'execute_in_lago' | 'order_only'").array(),
        'customer_id[]?': 'string.uuid[]',
        'number[]?': 'string[]',
        'order_form_number[]?': 'string[]',
        'quote_number[]?': 'string[]',
        'owner_id[]?': 'string.uuid[]',
        'search_term?': 'string',
        'executed_at_from?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'executed_at_to?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    )
    .output(OrdersPaginatedSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrdersLagoId: t.procedure
    .input(type({ lago_id: 'string.uuid' }))
    .output(OrderSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrdersLagoIdExecute: t.procedure
    .input(
      type({
        lago_id: 'string.uuid',
        'order?': type({
          'execution_mode?': OrderExecutionModeEnumSchema.describe(
            'How the order is carried out. It is only persisted when it differs from the mode already stored on the order, so restating the current mode never fails. Changing the mode of an order that has already been executed is rejected.',
          ),
        }),
      }),
    )
    .output(OrderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
