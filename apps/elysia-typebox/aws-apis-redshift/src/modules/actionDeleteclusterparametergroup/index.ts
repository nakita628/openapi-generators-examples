import { Elysia, t } from 'elysia'
import { ActionDeleteclusterparametergroupModel } from './model'

export const actionDeleteclusterparametergroup = new Elysia()
  .get('/#Action=DeleteClusterParameterGroup', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeleteclusterparametergroupModel.GET_DeleteClusterParameterGroupQuery,
    headers: ActionDeleteclusterparametergroupModel.GET_DeleteClusterParameterGroupHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Deletes a specified Amazon Redshift parameter group.</p> <note> <p>You cannot delete a parameter group if it is associated with a cluster.</p> </note>',
      operationId: 'GET_DeleteClusterParameterGroup',
    },
  })
  .post('/#Action=DeleteClusterParameterGroup', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeleteclusterparametergroupModel.POST_DeleteClusterParameterGroupQuery,
    headers: ActionDeleteclusterparametergroupModel.POST_DeleteClusterParameterGroupHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Deletes a specified Amazon Redshift parameter group.</p> <note> <p>You cannot delete a parameter group if it is associated with a cluster.</p> </note>',
      operationId: 'POST_DeleteClusterParameterGroup',
    },
  })
