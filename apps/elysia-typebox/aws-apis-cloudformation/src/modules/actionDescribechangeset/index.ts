import { Elysia, t } from 'elysia'
import { ActionDescribechangesetModel } from './model'

export const actionDescribechangeset = new Elysia()
  .get('/#Action=DescribeChangeSet', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribechangesetModel.GET_DescribeChangeSetQuery,
    headers: ActionDescribechangesetModel.GET_DescribeChangeSetHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        'Returns the inputs for the change set and a list of changes that CloudFormation will make if you execute the change set. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-updating-stacks-changesets.html">Updating Stacks Using Change Sets</a> in the CloudFormation User Guide.',
      operationId: 'GET_DescribeChangeSet',
    },
  })
  .post('/#Action=DescribeChangeSet', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribechangesetModel.POST_DescribeChangeSetQuery,
    headers: ActionDescribechangesetModel.POST_DescribeChangeSetHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        'Returns the inputs for the change set and a list of changes that CloudFormation will make if you execute the change set. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-updating-stacks-changesets.html">Updating Stacks Using Change Sets</a> in the CloudFormation User Guide.',
      operationId: 'POST_DescribeChangeSet',
    },
  })
