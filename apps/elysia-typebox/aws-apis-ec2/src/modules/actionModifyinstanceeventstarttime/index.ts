import { Elysia, t } from 'elysia'
import { ActionModifyinstanceeventstarttimeModel } from './model'

export const actionModifyinstanceeventstarttime = new Elysia()
  .get('/#Action=ModifyInstanceEventStartTime', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionModifyinstanceeventstarttimeModel.GET_ModifyInstanceEventStartTimeQuery,
    headers: ActionModifyinstanceeventstarttimeModel.GET_ModifyInstanceEventStartTimeHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Modifies the start time for a scheduled Amazon EC2 instance event.',
      operationId: 'GET_ModifyInstanceEventStartTime',
    },
  })
  .post('/#Action=ModifyInstanceEventStartTime', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionModifyinstanceeventstarttimeModel.POST_ModifyInstanceEventStartTimeQuery,
    headers: ActionModifyinstanceeventstarttimeModel.POST_ModifyInstanceEventStartTimeHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Modifies the start time for a scheduled Amazon EC2 instance event.',
      operationId: 'POST_ModifyInstanceEventStartTime',
    },
  })
