import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { StackResourceDriftStatusSchema } from '../components'

const t = initTRPC.create()

export const ActionListStackInstanceResourceDriftsRouter = t.router({
  getActionListStackInstanceResourceDrifts: t.procedure
    .input(
      type({
        StackSetName: type('string').and(
          /[a-zA-Z][-a-zA-Z0-9]*(?::[a-zA-Z0-9]{8}-[a-zA-Z0-9]{4}-[a-zA-Z0-9]{4}-[a-zA-Z0-9]{4}-[a-zA-Z0-9]{12})?/,
        ),
        'NextToken?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
        'MaxResults?': 'number.integer >= 1 & number.integer <= 100',
        'StackInstanceResourceDriftStatuses?': type(
          type(StackResourceDriftStatusSchema).array(),
        ).and(type('1 <= unknown[] <= 4')),
        StackInstanceAccount: type('string').and(/^[0-9]{12}$/),
        StackInstanceRegion: type('string').and(/^[a-zA-Z0-9-]{1,128}$/),
        OperationId: type('string')
          .and(/[a-zA-Z0-9][-a-zA-Z0-9]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        'CallAs?': "'SELF' | 'DELEGATED_ADMIN'",
        Action: "'ListStackInstanceResourceDrifts'",
        Version: "'2010-05-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionListStackInstanceResourceDrifts: t.procedure
    .input(type({ Action: "'ListStackInstanceResourceDrifts'", Version: "'2010-05-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
