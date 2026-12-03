import { Elysia, t } from 'elysia'
import { ActionModifytrafficmirrorsessionModel } from './model'

export const actionModifytrafficmirrorsession = new Elysia()
  .get('/#Action=ModifyTrafficMirrorSession', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionModifytrafficmirrorsessionModel.GET_ModifyTrafficMirrorSessionQuery,
    headers: ActionModifytrafficmirrorsessionModel.GET_ModifyTrafficMirrorSessionHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Modifies a Traffic Mirror session.',
      operationId: 'GET_ModifyTrafficMirrorSession',
    },
  })
  .post('/#Action=ModifyTrafficMirrorSession', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionModifytrafficmirrorsessionModel.POST_ModifyTrafficMirrorSessionQuery,
    headers: ActionModifytrafficmirrorsessionModel.POST_ModifyTrafficMirrorSessionHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Modifies a Traffic Mirror session.',
      operationId: 'POST_ModifyTrafficMirrorSession',
    },
  })
