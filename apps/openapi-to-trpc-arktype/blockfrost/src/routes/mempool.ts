import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  MempoolAddressesContentSchema,
  MempoolContentSchema,
  MempoolTxContentSchema,
} from '../components'

const t = initTRPC.create()

export const mempoolRouter = t.router({
  getMempool: t.procedure
    .input(
      type({
        'count?': 'number.integer >= 1 & number.integer <= 100',
        'page?': 'number.integer >= 1 & number.integer <= 21474836',
        'order?': "'asc' | 'desc'",
      }),
    )
    .output(MempoolContentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMempoolHash: t.procedure
    .input(type({ hash: 'string' }))
    .output(MempoolTxContentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMempoolAddressesAddress: t.procedure
    .input(
      type({
        address: 'string',
        'count?': 'number.integer >= 1 & number.integer <= 100',
        'page?': 'number.integer >= 1 & number.integer <= 21474836',
        'order?': "'asc' | 'desc'",
      }),
    )
    .output(MempoolAddressesContentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
