import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { TagKeyTypeSchema } from '../components'

const t = initTRPC.create()

export const ActionUntagServerCertificateRouter = t.router({
  getActionUntagServerCertificate: t.procedure
    .input(
      type({
        ServerCertificateName: type('string')
          .and(/[\w+=,.@-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        TagKeys: type(type(TagKeyTypeSchema).array()).and(type('unknown[] <= 50')),
        Action: "'UntagServerCertificate'",
        Version: "'2010-05-08'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionUntagServerCertificate: t.procedure
    .input(type({ Action: "'UntagServerCertificate'", Version: "'2010-05-08'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
