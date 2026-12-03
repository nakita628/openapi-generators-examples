import { Elysia, t } from 'elysia'
import { IntegerSchema } from '../../components/schemas'
import { ActionModifytrafficmirrorfilterruleModel } from './model'

export const actionModifytrafficmirrorfilterrule = new Elysia()
  .model({ Integer: IntegerSchema })
  .get('/#Action=ModifyTrafficMirrorFilterRule', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionModifytrafficmirrorfilterruleModel.GET_ModifyTrafficMirrorFilterRuleQuery,
    headers: ActionModifytrafficmirrorfilterruleModel.GET_ModifyTrafficMirrorFilterRuleHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Modifies the specified Traffic Mirror rule.</p> <p> <code>DestinationCidrBlock</code> and <code>SourceCidrBlock</code> must both be an IPv4 range or an IPv6 range.</p>',
      operationId: 'GET_ModifyTrafficMirrorFilterRule',
    },
  })
  .post('/#Action=ModifyTrafficMirrorFilterRule', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionModifytrafficmirrorfilterruleModel.POST_ModifyTrafficMirrorFilterRuleQuery,
    headers: ActionModifytrafficmirrorfilterruleModel.POST_ModifyTrafficMirrorFilterRuleHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Modifies the specified Traffic Mirror rule.</p> <p> <code>DestinationCidrBlock</code> and <code>SourceCidrBlock</code> must both be an IPv4 range or an IPv6 range.</p>',
      operationId: 'POST_ModifyTrafficMirrorFilterRule',
    },
  })
