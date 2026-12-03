import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { TagSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateHsmClientCertificateRouter = t.router({
  getActionCreateHsmClientCertificate: t.procedure
    .input(
      type({
        HsmClientCertificateIdentifier: type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'Tags?': type(type(TagSchema).and('unknown')).array(),
        Action: "'CreateHsmClientCertificate'",
        Version: "'2012-12-01'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateHsmClientCertificate: t.procedure
    .input(type({ Action: "'CreateHsmClientCertificate'", Version: "'2012-12-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
