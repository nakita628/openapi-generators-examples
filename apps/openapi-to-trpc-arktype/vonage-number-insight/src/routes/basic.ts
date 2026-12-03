import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { NiResponseJsonBasicSchema } from '../components'

const t = initTRPC.create()

export const basicRouter = t.router({
  getBasicFormat: t.procedure
    .input(
      type({
        format: "'json' | 'xml'",
        number: type('string').and(/^[0-9-+\(\)\s]*$/),
        'country?': type('string').and(/[A-Z]{2}/),
      }),
    )
    .output(NiResponseJsonBasicSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
