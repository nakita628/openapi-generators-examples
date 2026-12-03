import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ExternalLinksSchema,
  ProducerFullSchema,
  ProducerSchema,
  ProducersQueryOrderbySchema,
  ProducersSchema,
  SearchQuerySortSchema,
} from '../components'

const t = initTRPC.create()

export const producersRouter = t.router({
  getProducersId: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(type({ 'data?': ProducerSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProducersIdFull: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(type({ 'data?': ProducerFullSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProducersIdExternal: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(ExternalLinksSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProducers: t.procedure
    .input(
      type({
        'page?': 'number.integer',
        'limit?': 'number.integer',
        'q?': 'string',
        'order_by?': ProducersQueryOrderbySchema,
        'sort?': SearchQuerySortSchema,
        'letter?': 'string',
      }),
    )
    .output(ProducersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
