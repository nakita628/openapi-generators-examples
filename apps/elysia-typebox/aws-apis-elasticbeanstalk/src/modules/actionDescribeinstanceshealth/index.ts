import { Elysia, t } from 'elysia'
import { ActionDescribeinstanceshealthModel } from './model'

export const actionDescribeinstanceshealth = new Elysia()
  .get('/#Action=DescribeInstancesHealth', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribeinstanceshealthModel.GET_DescribeInstancesHealthQuery,
    headers: ActionDescribeinstanceshealthModel.GET_DescribeInstancesHealthHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        'Retrieves detailed information about the health of instances in your AWS Elastic Beanstalk. This operation requires <a href="https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/health-enhanced.html">enhanced health reporting</a>.',
      operationId: 'GET_DescribeInstancesHealth',
    },
  })
  .post('/#Action=DescribeInstancesHealth', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribeinstanceshealthModel.POST_DescribeInstancesHealthQuery,
    headers: ActionDescribeinstanceshealthModel.POST_DescribeInstancesHealthHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        'Retrieves detailed information about the health of instances in your AWS Elastic Beanstalk. This operation requires <a href="https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/health-enhanced.html">enhanced health reporting</a>.',
      operationId: 'POST_DescribeInstancesHealth',
    },
  })
