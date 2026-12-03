import { Elysia, t } from 'elysia'
import { FilterSchema, FilterValueListSchema, StringSchema } from '../../components/schemas'
import { ActionDescribedbclusterautomatedbackupsModel } from './model'

export const actionDescribedbclusterautomatedbackups = new Elysia()
  .model({ Filter: FilterSchema, FilterValueList: FilterValueListSchema, String: StringSchema })
  .get('/#Action=DescribeDBClusterAutomatedBackups', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribedbclusterautomatedbackupsModel.GET_DescribeDBClusterAutomatedBackupsQuery,
    headers:
      ActionDescribedbclusterautomatedbackupsModel.GET_DescribeDBClusterAutomatedBackupsHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Displays backups for both current and deleted DB clusters. For example, use this operation to find details about automated backups for previously deleted clusters. Current clusters are returned for both the <code>DescribeDBClusterAutomatedBackups</code> and <code>DescribeDBClusters</code> operations.</p> <p>All parameters are optional.</p>',
      operationId: 'GET_DescribeDBClusterAutomatedBackups',
    },
  })
  .post('/#Action=DescribeDBClusterAutomatedBackups', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribedbclusterautomatedbackupsModel.POST_DescribeDBClusterAutomatedBackupsQuery,
    headers:
      ActionDescribedbclusterautomatedbackupsModel.POST_DescribeDBClusterAutomatedBackupsHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Displays backups for both current and deleted DB clusters. For example, use this operation to find details about automated backups for previously deleted clusters. Current clusters are returned for both the <code>DescribeDBClusterAutomatedBackups</code> and <code>DescribeDBClusters</code> operations.</p> <p>All parameters are optional.</p>',
      operationId: 'POST_DescribeDBClusterAutomatedBackups',
    },
  })
