import { Elysia, t } from 'elysia'
import { FilterSchema, StringSchema, ValueStringListSchema } from '../../components/schemas'
import { ActionDescribetrafficmirrorsessionsModel } from './model'

export const actionDescribetrafficmirrorsessions = new Elysia()
  .model({ Filter: FilterSchema, String: StringSchema, ValueStringList: ValueStringListSchema })
  .get('/#Action=DescribeTrafficMirrorSessions', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribetrafficmirrorsessionsModel.GET_DescribeTrafficMirrorSessionsQuery,
    headers: ActionDescribetrafficmirrorsessionsModel.GET_DescribeTrafficMirrorSessionsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Describes one or more Traffic Mirror sessions. By default, all Traffic Mirror sessions are described. Alternatively, you can filter the results.',
      operationId: 'GET_DescribeTrafficMirrorSessions',
    },
  })
  .post('/#Action=DescribeTrafficMirrorSessions', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribetrafficmirrorsessionsModel.POST_DescribeTrafficMirrorSessionsQuery,
    headers: ActionDescribetrafficmirrorsessionsModel.POST_DescribeTrafficMirrorSessionsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Describes one or more Traffic Mirror sessions. By default, all Traffic Mirror sessions are described. Alternatively, you can filter the results.',
      operationId: 'POST_DescribeTrafficMirrorSessions',
    },
  })
