import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CompleteOTAUpdateSchema,
  PaginationMetaSchema,
  SimplifiedOTAUpdateSchema,
} from '../components'

const t = initTRPC.create()

export const otaUpdatesRouter = t.router({
  getOtaUpdates: t.procedure
    .input(
      type({
        'page[number]?': 'number.integer >= 1',
        'page[size]?': 'number.integer >= 1 & number.integer <= 250',
        'filter[status]?': "'in-progress' | 'completed' | 'failed'",
        'filter[sim_card_id]?': 'string',
        'filter[type]?': "'sim_card_network_preferences'",
      }),
    )
    .output(
      type({ 'data?': type(SimplifiedOTAUpdateSchema).array(), 'meta?': PaginationMetaSchema }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOtaUpdatesId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(type({ 'data?': CompleteOTAUpdateSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
