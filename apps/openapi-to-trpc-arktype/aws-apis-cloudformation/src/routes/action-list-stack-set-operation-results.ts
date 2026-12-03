import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { OperationResultFilterSchema } from '../components'

const t = initTRPC.create()

export const ActionListStackSetOperationResultsRouter = t.router({
  getActionListStackSetOperationResults: t.procedure
    .input(
      type({
        StackSetName: 'string',
        OperationId: type('string')
          .and(/[a-zA-Z0-9][-a-zA-Z0-9]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        'NextToken?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
        'MaxResults?': 'number.integer >= 1 & number.integer <= 100',
        'CallAs?': "'SELF' | 'DELEGATED_ADMIN'",
        'Filters?': type(type(OperationResultFilterSchema).array()).and(type('unknown[] <= 1')),
        Action: "'ListStackSetOperationResults'",
        Version: "'2010-05-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionListStackSetOperationResults: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        Action: "'ListStackSetOperationResults'",
        Version: "'2010-05-15'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
