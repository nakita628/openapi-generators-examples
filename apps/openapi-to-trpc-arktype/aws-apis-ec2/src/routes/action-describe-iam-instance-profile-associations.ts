import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { FilterSchema, IamInstanceProfileAssociationIdSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeIamInstanceProfileAssociationsRouter = t.router({
  getActionDescribeIamInstanceProfileAssociations: t.procedure
    .input(
      type({
        'AssociationId?': type(type(IamInstanceProfileAssociationIdSchema).and('unknown')).array(),
        'Filter?': type(type(FilterSchema).and('unknown')).array(),
        'MaxResults?': 'number.integer >= 5 & number.integer <= 1000',
        'NextToken?': 'string',
        Action: "'DescribeIamInstanceProfileAssociations'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeIamInstanceProfileAssociations: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        Action: "'DescribeIamInstanceProfileAssociations'",
        Version: "'2016-11-15'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
