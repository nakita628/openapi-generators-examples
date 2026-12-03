import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { URLInfoResponseSchema } from '../components'

const t = initTRPC.create()

export const urlInfoRouter = t.router({
  getUrlInfo: t.procedure
    .input(
      type({
        url: 'string',
        'fetch-content?': 'boolean',
        'ignore-certificate-errors?': 'boolean',
        'timeout?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'retry?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(URLInfoResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
