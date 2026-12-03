import { Elysia, t } from 'elysia'
import { ActionDeletedbparametergroupModel } from './model'

export const actionDeletedbparametergroup = new Elysia()
  .get('/#Action=DeleteDBParameterGroup', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletedbparametergroupModel.GET_DeleteDBParameterGroupQuery,
    headers: ActionDeletedbparametergroupModel.GET_DeleteDBParameterGroupHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        "Deletes a specified DB parameter group. The DB parameter group to be deleted can't be associated with any DB instances.",
      operationId: 'GET_DeleteDBParameterGroup',
    },
  })
  .post('/#Action=DeleteDBParameterGroup', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletedbparametergroupModel.POST_DeleteDBParameterGroupQuery,
    headers: ActionDeletedbparametergroupModel.POST_DeleteDBParameterGroupHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        "Deletes a specified DB parameter group. The DB parameter group to be deleted can't be associated with any DB instances.",
      operationId: 'POST_DeleteDBParameterGroup',
    },
  })
