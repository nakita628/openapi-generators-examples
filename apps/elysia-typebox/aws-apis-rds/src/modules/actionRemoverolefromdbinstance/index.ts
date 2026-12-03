import { Elysia, t } from 'elysia'
import { ActionRemoverolefromdbinstanceModel } from './model'

export const actionRemoverolefromdbinstance = new Elysia()
  .get('/#Action=RemoveRoleFromDBInstance', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionRemoverolefromdbinstanceModel.GET_RemoveRoleFromDBInstanceQuery,
    headers: ActionRemoverolefromdbinstanceModel.GET_RemoveRoleFromDBInstanceHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        'Disassociates an Amazon Web Services Identity and Access Management (IAM) role from a DB instance.',
      operationId: 'GET_RemoveRoleFromDBInstance',
    },
  })
  .post('/#Action=RemoveRoleFromDBInstance', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionRemoverolefromdbinstanceModel.POST_RemoveRoleFromDBInstanceQuery,
    headers: ActionRemoverolefromdbinstanceModel.POST_RemoveRoleFromDBInstanceHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        'Disassociates an Amazon Web Services Identity and Access Management (IAM) role from a DB instance.',
      operationId: 'POST_RemoveRoleFromDBInstance',
    },
  })
