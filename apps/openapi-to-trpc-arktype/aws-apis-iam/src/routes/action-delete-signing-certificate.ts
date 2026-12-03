import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDeleteSigningCertificateRouter = t.router({
  getActionDeleteSigningCertificate: t.procedure
    .input(
      type({
        'UserName?': type('string')
          .and(/[\w+=,.@-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        CertificateId: type('string')
          .and(/[\w]+/)
          .narrow((data, ctx) => [...data].length >= 24 || ctx.mustBe('at least 24 characters'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        Action: "'DeleteSigningCertificate'",
        Version: "'2010-05-08'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteSigningCertificate: t.procedure
    .input(type({ Action: "'DeleteSigningCertificate'", Version: "'2010-05-08'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
