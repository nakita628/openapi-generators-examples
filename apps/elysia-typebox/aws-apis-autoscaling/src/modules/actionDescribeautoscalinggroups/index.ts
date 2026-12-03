import { Elysia, t } from 'elysia'
import { FilterSchema, ValuesSchema, XmlStringSchema } from '../../components/schemas'
import { ActionDescribeautoscalinggroupsModel } from './model'

export const actionDescribeautoscalinggroups = new Elysia()
  .model({ Filter: FilterSchema, Values: ValuesSchema, XmlString: XmlStringSchema })
  .get('/#Action=DescribeAutoScalingGroups', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribeautoscalinggroupsModel.GET_DescribeAutoScalingGroupsQuery,
    headers: ActionDescribeautoscalinggroupsModel.GET_DescribeAutoScalingGroupsHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Gets information about the Auto Scaling groups in the account and Region.</p> <p>If you specify Auto Scaling group names, the output includes information for only the specified Auto Scaling groups. If you specify filters, the output includes information for only those Auto Scaling groups that meet the filter criteria. If you do not specify group names or filters, the output includes information for all Auto Scaling groups. </p> <p>This operation also returns information about instances in Auto Scaling groups. To retrieve information about the instances in a warm pool, you must call the <a>DescribeWarmPool</a> API. </p>',
      operationId: 'GET_DescribeAutoScalingGroups',
    },
  })
  .post('/#Action=DescribeAutoScalingGroups', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribeautoscalinggroupsModel.POST_DescribeAutoScalingGroupsQuery,
    headers: ActionDescribeautoscalinggroupsModel.POST_DescribeAutoScalingGroupsHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Gets information about the Auto Scaling groups in the account and Region.</p> <p>If you specify Auto Scaling group names, the output includes information for only the specified Auto Scaling groups. If you specify filters, the output includes information for only those Auto Scaling groups that meet the filter criteria. If you do not specify group names or filters, the output includes information for all Auto Scaling groups. </p> <p>This operation also returns information about instances in Auto Scaling groups. To retrieve information about the instances in a warm pool, you must call the <a>DescribeWarmPool</a> API. </p>',
      operationId: 'POST_DescribeAutoScalingGroups',
    },
  })
