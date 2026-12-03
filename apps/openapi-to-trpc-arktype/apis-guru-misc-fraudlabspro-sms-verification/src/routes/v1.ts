import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1VerificationResult: t.procedure
    .input(type({ tran_id: 'string', key: 'string', 'format?': "'json' | 'xml'", otp: 'string' }))
    .output(type('string'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1VerificationSend: t.procedure
    .input(
      type({
        'country_code?': 'string',
        'format?': "'json' | 'xml'",
        tel: 'string',
        key: 'string',
        'mesg?': 'string',
      }),
    )
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
