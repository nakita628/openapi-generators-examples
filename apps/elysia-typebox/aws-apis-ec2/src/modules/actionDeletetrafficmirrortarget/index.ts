import { Elysia, t } from 'elysia'
import { ActionDeletetrafficmirrortargetModel } from './model'

export const actionDeletetrafficmirrortarget = new Elysia()
  .get('/#Action=DeleteTrafficMirrorTarget', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletetrafficmirrortargetModel.GET_DeleteTrafficMirrorTargetQuery,
    headers: ActionDeletetrafficmirrortargetModel.GET_DeleteTrafficMirrorTargetHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Deletes the specified Traffic Mirror target.</p> <p>You cannot delete a Traffic Mirror target that is in use by a Traffic Mirror session.</p>',
      operationId: 'GET_DeleteTrafficMirrorTarget',
    },
  })
  .post('/#Action=DeleteTrafficMirrorTarget', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletetrafficmirrortargetModel.POST_DeleteTrafficMirrorTargetQuery,
    headers: ActionDeletetrafficmirrortargetModel.POST_DeleteTrafficMirrorTargetHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Deletes the specified Traffic Mirror target.</p> <p>You cannot delete a Traffic Mirror target that is in use by a Traffic Mirror session.</p>',
      operationId: 'POST_DeleteTrafficMirrorTarget',
    },
  })
