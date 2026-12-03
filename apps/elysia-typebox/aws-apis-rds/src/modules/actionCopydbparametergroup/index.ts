import { Elysia, t } from 'elysia'
import { StringSchema, TagSchema } from '../../components/schemas'
import { ActionCopydbparametergroupModel } from './model'

export const actionCopydbparametergroup = new Elysia()
  .model({ String: StringSchema, Tag: TagSchema })
  .get('/#Action=CopyDBParameterGroup', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCopydbparametergroupModel.GET_CopyDBParameterGroupQuery,
    headers: ActionCopydbparametergroupModel.GET_CopyDBParameterGroupHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description: 'Copies the specified DB parameter group.',
      operationId: 'GET_CopyDBParameterGroup',
    },
  })
  .post('/#Action=CopyDBParameterGroup', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCopydbparametergroupModel.POST_CopyDBParameterGroupQuery,
    headers: ActionCopydbparametergroupModel.POST_CopyDBParameterGroupHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description: 'Copies the specified DB parameter group.',
      operationId: 'POST_CopyDBParameterGroup',
    },
  })
