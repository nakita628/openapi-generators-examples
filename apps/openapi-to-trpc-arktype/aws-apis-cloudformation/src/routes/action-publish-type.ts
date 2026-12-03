import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionPublishTypeRouter = t.router({
  getActionPublishType: t.procedure
    .input(
      type({
        'Type?': "'RESOURCE' | 'MODULE' | 'HOOK'",
        'Arn?': type('string')
          .and(/arn:aws[A-Za-z0-9-]{0,64}:cloudformation:[A-Za-z0-9-]{1,64}:[0-9]{12}:type\/.+/)
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
        'TypeName?': type('string')
          .and(/[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}(::MODULE){0,1}/)
          .narrow((data, ctx) => [...data].length >= 10 || ctx.mustBe('at least 10 characters'))
          .narrow((data, ctx) => [...data].length <= 204 || ctx.mustBe('at most 204 characters')),
        'PublicVersionNumber?': type('string')
          .and(/^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(.*)$/)
          .narrow((data, ctx) => [...data].length >= 5 || ctx.mustBe('at least 5 characters')),
        Action: "'PublishType'",
        Version: "'2010-05-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionPublishType: t.procedure
    .input(type({ Action: "'PublishType'", Version: "'2010-05-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
