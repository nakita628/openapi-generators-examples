import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DetailRecordsSearchResponseSchema } from '../components'

const t = initTRPC.create()

export const detailRecordsRouter = t.router({
  getDetailRecords: t.procedure
    .input(
      type({
        'filter[record_type]': 'string',
        'filter[date_range]?': 'string',
        'filter?': 'unknown',
        'page[number]?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
        'page[size]?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 50',
        'sort?': 'string[]',
      }),
    )
    .output(DetailRecordsSearchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
