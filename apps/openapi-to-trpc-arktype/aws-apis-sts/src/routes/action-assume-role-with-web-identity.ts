import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { PolicyDescriptorTypeSchema } from '../components'

const t = initTRPC.create()

export const ActionAssumeRoleWithWebIdentityRouter = t.router({
  getActionAssumeRoleWithWebIdentity: t.procedure
    .input(
      type({
        RoleArn: type('string')
          .and(/[\u0009\u000A\u000D\u0020-\u007E\u0085\u00A0-\uD7FF\uE000-\uFFFD\u10000-\u10FFFF]+/)
          .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
        RoleSessionName: type('string')
          .and(/[\w+=,.@-]*/)
          .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        WebIdentityToken: type('string')
          .narrow((data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'))
          .narrow(
            (data, ctx) => [...data].length <= 20000 || ctx.mustBe('at most 20000 characters'),
          ),
        'ProviderId?': type('string')
          .narrow((data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
        'PolicyArns?': type(PolicyDescriptorTypeSchema).array(),
        'Policy?': type('string')
          .and(/[\u0009\u000A\u000D\u0020-\u00FF]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
        'DurationSeconds?': 'number.integer >= 900 & number.integer <= 43200',
        Action: "'AssumeRoleWithWebIdentity'",
        Version: "'2011-06-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionAssumeRoleWithWebIdentity: t.procedure
    .input(type({ Action: "'AssumeRoleWithWebIdentity'", Version: "'2011-06-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
