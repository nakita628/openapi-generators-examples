import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionGetServiceLastAccessedDetailsWithEntitiesRouter = t.router({
  getActionGetServiceLastAccessedDetailsWithEntities: t.procedure
    .input(
      type({
        JobId: type('string').narrow(
          (data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters'),
        ),
        ServiceNamespace: type('string')
          .and(/[\w-]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        'MaxItems?': 'number.integer >= 1 & number.integer <= 1000',
        'Marker?': type('string')
          .and(/[\u0020-\u00FF]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 320 || ctx.mustBe('at most 320 characters')),
        Action: "'GetServiceLastAccessedDetailsWithEntities'",
        Version: "'2010-05-08'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetServiceLastAccessedDetailsWithEntities: t.procedure
    .input(type({ Action: "'GetServiceLastAccessedDetailsWithEntities'", Version: "'2010-05-08'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
