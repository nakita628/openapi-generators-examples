import { Elysia, t } from 'elysia'
import { ActionDescribeaccountlimitsModel } from './model'

export const actionDescribeaccountlimits = new Elysia()
  .get('/#Action=DescribeAccountLimits', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribeaccountlimitsModel.GET_DescribeAccountLimitsQuery,
    headers: ActionDescribeaccountlimitsModel.GET_DescribeAccountLimitsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Retrieves your account\'s CloudFormation limits, such as the maximum number of stacks that you can create in your account. For more information about account limits, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/cloudformation-limits.html">CloudFormation Quotas</a> in the <i>CloudFormation User Guide</i>.',
      operationId: 'GET_DescribeAccountLimits',
    },
  })
  .post('/#Action=DescribeAccountLimits', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribeaccountlimitsModel.POST_DescribeAccountLimitsQuery,
    headers: ActionDescribeaccountlimitsModel.POST_DescribeAccountLimitsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Retrieves your account\'s CloudFormation limits, such as the maximum number of stacks that you can create in your account. For more information about account limits, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/cloudformation-limits.html">CloudFormation Quotas</a> in the <i>CloudFormation User Guide</i>.',
      operationId: 'POST_DescribeAccountLimits',
    },
  })
