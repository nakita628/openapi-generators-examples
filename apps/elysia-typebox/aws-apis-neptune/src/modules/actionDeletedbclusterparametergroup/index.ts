import { Elysia, t } from 'elysia'
import { ActionDeletedbclusterparametergroupModel } from './model'

export const actionDeletedbclusterparametergroup = new Elysia()
  .get('/#Action=DeleteDBClusterParameterGroup', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletedbclusterparametergroupModel.GET_DeleteDBClusterParameterGroupQuery,
    headers: ActionDeletedbclusterparametergroupModel.GET_DeleteDBClusterParameterGroupHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        "Deletes a specified DB cluster parameter group. The DB cluster parameter group to be deleted can't be associated with any DB clusters.",
      operationId: 'GET_DeleteDBClusterParameterGroup',
    },
  })
  .post('/#Action=DeleteDBClusterParameterGroup', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletedbclusterparametergroupModel.POST_DeleteDBClusterParameterGroupQuery,
    headers: ActionDeletedbclusterparametergroupModel.POST_DeleteDBClusterParameterGroupHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        "Deletes a specified DB cluster parameter group. The DB cluster parameter group to be deleted can't be associated with any DB clusters.",
      operationId: 'POST_DeleteDBClusterParameterGroup',
    },
  })
