import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DnsRecordEntitySchema } from '../components'

const t = initTRPC.create()

export const dnsRecordsRouter = t.router({
  getDnsRecords: t.procedure
    .input(
      type({
        'cursor?': 'string',
        'per_page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(type(DnsRecordEntitySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
