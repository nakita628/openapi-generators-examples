import { Elysia, t } from 'elysia'
import { ActionDeletetrafficmirrorsessionModel } from './model'

export const actionDeletetrafficmirrorsession = new Elysia()
  .get('/#Action=DeleteTrafficMirrorSession', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletetrafficmirrorsessionModel.GET_DeleteTrafficMirrorSessionQuery,
    headers: ActionDeletetrafficmirrorsessionModel.GET_DeleteTrafficMirrorSessionHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Deletes the specified Traffic Mirror session.',
      operationId: 'GET_DeleteTrafficMirrorSession',
    },
  })
  .post('/#Action=DeleteTrafficMirrorSession', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletetrafficmirrorsessionModel.POST_DeleteTrafficMirrorSessionQuery,
    headers: ActionDeletetrafficmirrorsessionModel.POST_DeleteTrafficMirrorSessionHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Deletes the specified Traffic Mirror session.',
      operationId: 'POST_DeleteTrafficMirrorSession',
    },
  })
