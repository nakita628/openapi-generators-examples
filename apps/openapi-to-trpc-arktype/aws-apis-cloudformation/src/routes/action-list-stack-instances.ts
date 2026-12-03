import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { StackInstanceFilterSchema } from '../components'

const t = initTRPC.create()

export const ActionListStackInstancesRouter = t.router({
  getActionListStackInstances: t.procedure
    .input(
      type({
        StackSetName: 'string',
        'NextToken?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
        'MaxResults?': 'number.integer >= 1 & number.integer <= 100',
        'Filters?': type(type(StackInstanceFilterSchema).array()).and(type('unknown[] <= 3')),
        'StackInstanceAccount?': type('string').and(/^[0-9]{12}$/),
        'StackInstanceRegion?': type('string').and(/^[a-zA-Z0-9-]{1,128}$/),
        'CallAs?': "'SELF' | 'DELEGATED_ADMIN'",
        Action: "'ListStackInstances'",
        Version: "'2010-05-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionListStackInstances: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        Action: "'ListStackInstances'",
        Version: "'2010-05-15'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
