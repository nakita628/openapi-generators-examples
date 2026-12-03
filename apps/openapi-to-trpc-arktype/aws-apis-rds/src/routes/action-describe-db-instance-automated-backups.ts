import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { FilterSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeDBInstanceAutomatedBackupsRouter = t.router({
  getActionDescribeDBInstanceAutomatedBackups: t.procedure
    .input(
      type({
        'DbiResourceId?': 'string',
        'DBInstanceIdentifier?': 'string',
        'Filters?': type(type(FilterSchema).and('unknown')).array(),
        'MaxRecords?': 'number.integer',
        'Marker?': 'string',
        'DBInstanceAutomatedBackupsArn?': 'string',
        Action: "'DescribeDBInstanceAutomatedBackups'",
        Version: "'2014-10-31'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeDBInstanceAutomatedBackups: t.procedure
    .input(
      type({
        'MaxRecords?': 'string',
        'Marker?': 'string',
        Action: "'DescribeDBInstanceAutomatedBackups'",
        Version: "'2014-10-31'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
