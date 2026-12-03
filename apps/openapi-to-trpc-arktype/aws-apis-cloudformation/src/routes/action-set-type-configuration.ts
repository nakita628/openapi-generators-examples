import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionSetTypeConfigurationRouter = t.router({
  getActionSetTypeConfiguration: t.procedure
    .input(
      type({
        'TypeArn?': type('string')
          .and(/arn:aws[A-Za-z0-9-]{0,64}:cloudformation:[A-Za-z0-9-]{1,64}:([0-9]{12})?:type\/.+/)
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
        Configuration: type('string')
          .and(/[\s\S]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow(
            (data, ctx) => [...data].length <= 204800 || ctx.mustBe('at most 204800 characters'),
          ),
        'ConfigurationAlias?': type('string')
          .and(/^[a-zA-Z0-9]{1,256}$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
        'TypeName?': type('string')
          .and(/[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}(::MODULE){0,1}/)
          .narrow((data, ctx) => [...data].length >= 10 || ctx.mustBe('at least 10 characters'))
          .narrow((data, ctx) => [...data].length <= 204 || ctx.mustBe('at most 204 characters')),
        'Type?': "'RESOURCE' | 'MODULE' | 'HOOK'",
        Action: "'SetTypeConfiguration'",
        Version: "'2010-05-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionSetTypeConfiguration: t.procedure
    .input(type({ Action: "'SetTypeConfiguration'", Version: "'2010-05-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
