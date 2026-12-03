import { Elysia, t } from 'elysia'
import { FilterSchema, StringSchema, ValueStringListSchema } from '../../components/schemas'
import { ActionDescribetrafficmirrortargetsModel } from './model'

export const actionDescribetrafficmirrortargets = new Elysia()
  .model({ Filter: FilterSchema, String: StringSchema, ValueStringList: ValueStringListSchema })
  .get('/#Action=DescribeTrafficMirrorTargets', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribetrafficmirrortargetsModel.GET_DescribeTrafficMirrorTargetsQuery,
    headers: ActionDescribetrafficmirrortargetsModel.GET_DescribeTrafficMirrorTargetsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Information about one or more Traffic Mirror targets.',
      operationId: 'GET_DescribeTrafficMirrorTargets',
    },
  })
  .post('/#Action=DescribeTrafficMirrorTargets', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribetrafficmirrortargetsModel.POST_DescribeTrafficMirrorTargetsQuery,
    headers: ActionDescribetrafficmirrortargetsModel.POST_DescribeTrafficMirrorTargetsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Information about one or more Traffic Mirror targets.',
      operationId: 'POST_DescribeTrafficMirrorTargets',
    },
  })
