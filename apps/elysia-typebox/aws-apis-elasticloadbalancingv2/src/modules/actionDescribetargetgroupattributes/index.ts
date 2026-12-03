import { Elysia, t } from 'elysia'
import { ActionDescribetargetgroupattributesModel } from './model'

export const actionDescribetargetgroupattributes = new Elysia()
  .get('/#Action=DescribeTargetGroupAttributes', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribetargetgroupattributesModel.GET_DescribeTargetGroupAttributesQuery,
    headers: ActionDescribetargetgroupattributesModel.GET_DescribeTargetGroupAttributesHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Describes the attributes for the specified target group.</p> <p>For more information, see the following:</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/application/load-balancer-target-groups.html#target-group-attributes">Target group attributes</a> in the <i>Application Load Balancers Guide</i> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/network/load-balancer-target-groups.html#target-group-attributes">Target group attributes</a> in the <i>Network Load Balancers Guide</i> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/gateway/target-groups.html#target-group-attributes">Target group attributes</a> in the <i>Gateway Load Balancers Guide</i> </p> </li> </ul>',
      operationId: 'GET_DescribeTargetGroupAttributes',
    },
  })
  .post('/#Action=DescribeTargetGroupAttributes', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribetargetgroupattributesModel.POST_DescribeTargetGroupAttributesQuery,
    headers: ActionDescribetargetgroupattributesModel.POST_DescribeTargetGroupAttributesHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Describes the attributes for the specified target group.</p> <p>For more information, see the following:</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/application/load-balancer-target-groups.html#target-group-attributes">Target group attributes</a> in the <i>Application Load Balancers Guide</i> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/network/load-balancer-target-groups.html#target-group-attributes">Target group attributes</a> in the <i>Network Load Balancers Guide</i> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/gateway/target-groups.html#target-group-attributes">Target group attributes</a> in the <i>Gateway Load Balancers Guide</i> </p> </li> </ul>',
      operationId: 'POST_DescribeTargetGroupAttributes',
    },
  })
