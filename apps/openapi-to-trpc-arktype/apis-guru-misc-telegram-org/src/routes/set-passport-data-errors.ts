import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { PassportElementErrorSchema } from '../components'

const t = initTRPC.create()

export const setPassportDataErrorsRouter = t.router({
  postSetPassportDataErrors: t.procedure
    .input(
      type({
        errors: type(PassportElementErrorSchema)
          .array()
          .describe('A JSON-serialized array describing the errors'),
        user_id: type('number.integer').describe('User identifier'),
      }),
    )
    .output(type({ ok: 'boolean', result: 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
