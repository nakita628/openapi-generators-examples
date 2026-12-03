import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { PaginationMetaSchema, SIMCardGroupActionSchema } from '../components'

const t = initTRPC.create()

export const simCardGroupActionsRouter = t.router({
  getSimCardGroupActions: t.procedure
    .input(
      type({
        'page[number]?': 'number.integer >= 1',
        'page[size]?': 'number.integer >= 1 & number.integer <= 250',
        'filter[sim_card_group_id]?': 'string.uuid',
        'filter[status]?': "'in-progress' | 'completed' | 'failed'",
        'filter[type]?': "'set_private_wireless_gateway' | 'remove_private_wireless_gateway'",
      }),
    )
    .output(
      type({ 'data?': type(SIMCardGroupActionSchema).array(), 'meta?': PaginationMetaSchema }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSimCardGroupActionsId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(type({ 'data?': SIMCardGroupActionSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
