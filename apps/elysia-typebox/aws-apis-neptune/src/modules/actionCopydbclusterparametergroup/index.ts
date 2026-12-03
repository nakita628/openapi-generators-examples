import { Elysia, t } from 'elysia'
import { StringSchema, TagSchema } from '../../components/schemas'
import { ActionCopydbclusterparametergroupModel } from './model'

export const actionCopydbclusterparametergroup = new Elysia()
  .model({ String: StringSchema, Tag: TagSchema })
  .get('/#Action=CopyDBClusterParameterGroup', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCopydbclusterparametergroupModel.GET_CopyDBClusterParameterGroupQuery,
    headers: ActionCopydbclusterparametergroupModel.GET_CopyDBClusterParameterGroupHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description: 'Copies the specified DB cluster parameter group.',
      operationId: 'GET_CopyDBClusterParameterGroup',
    },
  })
  .post('/#Action=CopyDBClusterParameterGroup', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCopydbclusterparametergroupModel.POST_CopyDBClusterParameterGroupQuery,
    headers: ActionCopydbclusterparametergroupModel.POST_CopyDBClusterParameterGroupHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description: 'Copies the specified DB cluster parameter group.',
      operationId: 'POST_CopyDBClusterParameterGroup',
    },
  })
