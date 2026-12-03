import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionListServerCertificateTagsRouter = t.router({
  getActionListServerCertificateTags: t.procedure
    .input(
      type({
        ServerCertificateName: type('string')
          .and(/[\w+=,.@-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        'Marker?': type('string')
          .and(/[\u0020-\u00FF]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 320 || ctx.mustBe('at most 320 characters')),
        'MaxItems?': 'number.integer >= 1 & number.integer <= 1000',
        Action: "'ListServerCertificateTags'",
        Version: "'2010-05-08'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionListServerCertificateTags: t.procedure
    .input(
      type({
        'MaxItems?': 'string',
        'Marker?': 'string',
        Action: "'ListServerCertificateTags'",
        Version: "'2010-05-08'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
