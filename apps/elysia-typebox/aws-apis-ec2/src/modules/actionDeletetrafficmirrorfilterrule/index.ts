import { Elysia, t } from 'elysia'
import { ActionDeletetrafficmirrorfilterruleModel } from './model'

export const actionDeletetrafficmirrorfilterrule = new Elysia()
  .get('/#Action=DeleteTrafficMirrorFilterRule', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletetrafficmirrorfilterruleModel.GET_DeleteTrafficMirrorFilterRuleQuery,
    headers: ActionDeletetrafficmirrorfilterruleModel.GET_DeleteTrafficMirrorFilterRuleHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Deletes the specified Traffic Mirror rule.',
      operationId: 'GET_DeleteTrafficMirrorFilterRule',
    },
  })
  .post('/#Action=DeleteTrafficMirrorFilterRule', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletetrafficmirrorfilterruleModel.POST_DeleteTrafficMirrorFilterRuleQuery,
    headers: ActionDeletetrafficmirrorfilterruleModel.POST_DeleteTrafficMirrorFilterRuleHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Deletes the specified Traffic Mirror rule.',
      operationId: 'POST_DeleteTrafficMirrorFilterRule',
    },
  })
