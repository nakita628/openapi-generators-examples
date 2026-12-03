import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { NiResponseJsonStandardSchema } from '../components'

const t = initTRPC.create()

export const standardRouter = t.router({
  getStandardFormat: t.procedure
    .input(
      type({
        format: "'json' | 'xml'",
        number: type('string').and(/^[0-9-+\(\)\s]*$/),
        'country?': type('string').and(/[A-Z]{2}/),
        'cnam?': 'boolean',
      }),
    )
    .output(NiResponseJsonStandardSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
