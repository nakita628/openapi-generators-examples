import { Elysia, t } from 'elysia'
import { ActionDescribescalingprocesstypesModel } from './model'

export const actionDescribescalingprocesstypes = new Elysia()
  .get('/#Action=DescribeScalingProcessTypes', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribescalingprocesstypesModel.GET_DescribeScalingProcessTypesQuery,
    headers: ActionDescribescalingprocesstypesModel.GET_DescribeScalingProcessTypesHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        'Describes the scaling process types for use with the <a>ResumeProcesses</a> and <a>SuspendProcesses</a> APIs.',
      operationId: 'GET_DescribeScalingProcessTypes',
    },
  })
  .post('/#Action=DescribeScalingProcessTypes', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribescalingprocesstypesModel.POST_DescribeScalingProcessTypesQuery,
    headers: ActionDescribescalingprocesstypesModel.POST_DescribeScalingProcessTypesHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        'Describes the scaling process types for use with the <a>ResumeProcesses</a> and <a>SuspendProcesses</a> APIs.',
      operationId: 'POST_DescribeScalingProcessTypes',
    },
  })
