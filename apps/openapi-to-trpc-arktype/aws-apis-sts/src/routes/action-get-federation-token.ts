import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { PolicyDescriptorTypeSchema, TagSchema } from '../components'

const t = initTRPC.create()

export const ActionGetFederationTokenRouter = t.router({
  getActionGetFederationToken: t.procedure
    .input(
      type({
        Name: type('string')
          .and(/[\w+=,.@-]*/)
          .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
          .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters')),
        'Policy?': type('string')
          .and(/[\u0009\u000A\u000D\u0020-\u00FF]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
        'PolicyArns?': type(PolicyDescriptorTypeSchema).array(),
        'DurationSeconds?': 'number.integer >= 900 & number.integer <= 129600',
        'Tags?': type(type(TagSchema).array()).and(type('unknown[] <= 50')),
        Action: "'GetFederationToken'",
        Version: "'2011-06-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetFederationToken: t.procedure
    .input(type({ Action: "'GetFederationToken'", Version: "'2011-06-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
