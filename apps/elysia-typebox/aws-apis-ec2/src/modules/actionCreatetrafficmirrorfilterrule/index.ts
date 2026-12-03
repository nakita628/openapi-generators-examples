import { Elysia, t } from 'elysia'
import { IntegerSchema } from '../../components/schemas'
import { ActionCreatetrafficmirrorfilterruleModel } from './model'

export const actionCreatetrafficmirrorfilterrule = new Elysia()
  .model({ Integer: IntegerSchema })
  .get('/#Action=CreateTrafficMirrorFilterRule', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreatetrafficmirrorfilterruleModel.GET_CreateTrafficMirrorFilterRuleQuery,
    headers: ActionCreatetrafficmirrorfilterruleModel.GET_CreateTrafficMirrorFilterRuleHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Creates a Traffic Mirror filter rule.</p> <p>A Traffic Mirror rule defines the Traffic Mirror source traffic to mirror.</p> <p>You need the Traffic Mirror filter ID when you create the rule.</p>',
      operationId: 'GET_CreateTrafficMirrorFilterRule',
    },
  })
  .post('/#Action=CreateTrafficMirrorFilterRule', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreatetrafficmirrorfilterruleModel.POST_CreateTrafficMirrorFilterRuleQuery,
    headers: ActionCreatetrafficmirrorfilterruleModel.POST_CreateTrafficMirrorFilterRuleHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Creates a Traffic Mirror filter rule.</p> <p>A Traffic Mirror rule defines the Traffic Mirror source traffic to mirror.</p> <p>You need the Traffic Mirror filter ID when you create the rule.</p>',
      operationId: 'POST_CreateTrafficMirrorFilterRule',
    },
  })
