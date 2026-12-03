import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { PortabilityCheckDetailsSchema } from '../components'

const t = initTRPC.create()

export const portabilityChecksRouter = t.router({
  postPortabilityChecks: t.procedure
    .input(
      type({
        'phone_numbers?': type('string[]').describe(
          'The list of +E.164 formatted phone numbers to check for portability',
        ),
      }),
    )
    .output(type({ 'data?': type(PortabilityCheckDetailsSchema).array() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
