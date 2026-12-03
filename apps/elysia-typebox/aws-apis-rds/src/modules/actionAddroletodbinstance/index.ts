import { Elysia, t } from 'elysia'
import { ActionAddroletodbinstanceModel } from './model'

export const actionAddroletodbinstance = new Elysia()
  .get('/#Action=AddRoleToDBInstance', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionAddroletodbinstanceModel.GET_AddRoleToDBInstanceQuery,
    headers: ActionAddroletodbinstanceModel.GET_AddRoleToDBInstanceHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void(), 483: t.Void() },
    detail: {
      tags: [],
      description:
        "<p>Associates an Amazon Web Services Identity and Access Management (IAM) role with a DB instance.</p> <note> <p>To add a role to a DB instance, the status of the DB instance must be <code>available</code>.</p> </note> <p>This command doesn't apply to RDS Custom.</p>",
      operationId: 'GET_AddRoleToDBInstance',
    },
  })
  .post('/#Action=AddRoleToDBInstance', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionAddroletodbinstanceModel.POST_AddRoleToDBInstanceQuery,
    headers: ActionAddroletodbinstanceModel.POST_AddRoleToDBInstanceHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void(), 483: t.Void() },
    detail: {
      tags: [],
      description:
        "<p>Associates an Amazon Web Services Identity and Access Management (IAM) role with a DB instance.</p> <note> <p>To add a role to a DB instance, the status of the DB instance must be <code>available</code>.</p> </note> <p>This command doesn't apply to RDS Custom.</p>",
      operationId: 'POST_AddRoleToDBInstance',
    },
  })
