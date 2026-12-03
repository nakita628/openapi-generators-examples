import { Elysia, t } from 'elysia'
import { ActionDescribevaliddbinstancemodificationsModel } from './model'

export const actionDescribevaliddbinstancemodifications = new Elysia()
  .get('/#Action=DescribeValidDBInstanceModifications', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionDescribevaliddbinstancemodificationsModel.GET_DescribeValidDBInstanceModificationsQuery,
    headers:
      ActionDescribevaliddbinstancemodificationsModel.GET_DescribeValidDBInstanceModificationsHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        "<p>You can call <code>DescribeValidDBInstanceModifications</code> to learn what modifications you can make to your DB instance. You can use this information when you call <code>ModifyDBInstance</code>.</p> <p>This command doesn't apply to RDS Custom.</p>",
      operationId: 'GET_DescribeValidDBInstanceModifications',
    },
  })
  .post('/#Action=DescribeValidDBInstanceModifications', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionDescribevaliddbinstancemodificationsModel.POST_DescribeValidDBInstanceModificationsQuery,
    headers:
      ActionDescribevaliddbinstancemodificationsModel.POST_DescribeValidDBInstanceModificationsHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        "<p>You can call <code>DescribeValidDBInstanceModifications</code> to learn what modifications you can make to your DB instance. You can use this information when you call <code>ModifyDBInstance</code>.</p> <p>This command doesn't apply to RDS Custom.</p>",
      operationId: 'POST_DescribeValidDBInstanceModifications',
    },
  })
