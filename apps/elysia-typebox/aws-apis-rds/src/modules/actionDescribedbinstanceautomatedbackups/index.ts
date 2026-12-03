import { Elysia, t } from 'elysia'
import { FilterSchema, FilterValueListSchema, StringSchema } from '../../components/schemas'
import { ActionDescribedbinstanceautomatedbackupsModel } from './model'

export const actionDescribedbinstanceautomatedbackups = new Elysia()
  .model({ Filter: FilterSchema, FilterValueList: FilterValueListSchema, String: StringSchema })
  .get('/#Action=DescribeDBInstanceAutomatedBackups', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionDescribedbinstanceautomatedbackupsModel.GET_DescribeDBInstanceAutomatedBackupsQuery,
    headers:
      ActionDescribedbinstanceautomatedbackupsModel.GET_DescribeDBInstanceAutomatedBackupsHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Displays backups for both current and deleted instances. For example, use this operation to find details about automated backups for previously deleted instances. Current instances with retention periods greater than zero (0) are returned for both the <code>DescribeDBInstanceAutomatedBackups</code> and <code>DescribeDBInstances</code> operations.</p> <p>All parameters are optional.</p>',
      operationId: 'GET_DescribeDBInstanceAutomatedBackups',
    },
  })
  .post('/#Action=DescribeDBInstanceAutomatedBackups', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionDescribedbinstanceautomatedbackupsModel.POST_DescribeDBInstanceAutomatedBackupsQuery,
    headers:
      ActionDescribedbinstanceautomatedbackupsModel.POST_DescribeDBInstanceAutomatedBackupsHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Displays backups for both current and deleted instances. For example, use this operation to find details about automated backups for previously deleted instances. Current instances with retention periods greater than zero (0) are returned for both the <code>DescribeDBInstanceAutomatedBackups</code> and <code>DescribeDBInstances</code> operations.</p> <p>All parameters are optional.</p>',
      operationId: 'POST_DescribeDBInstanceAutomatedBackups',
    },
  })
