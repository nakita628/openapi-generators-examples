import { Elysia, t } from 'elysia'
import { ActionDescribestackeventsModel } from './model'

export const actionDescribestackevents = new Elysia()
  .get('/#Action=DescribeStackEvents', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribestackeventsModel.GET_DescribeStackEventsQuery,
    headers: ActionDescribestackeventsModel.GET_DescribeStackEventsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Returns all stack related events for a specified stack in reverse chronological order. For more information about a stack\'s event history, go to <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/concept-stack.html">Stacks</a> in the CloudFormation User Guide.</p> <note> <p>You can list events for stacks that have failed to create or have been deleted by specifying the unique stack identifier (stack ID).</p> </note>',
      operationId: 'GET_DescribeStackEvents',
    },
  })
  .post('/#Action=DescribeStackEvents', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribestackeventsModel.POST_DescribeStackEventsQuery,
    headers: ActionDescribestackeventsModel.POST_DescribeStackEventsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Returns all stack related events for a specified stack in reverse chronological order. For more information about a stack\'s event history, go to <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/concept-stack.html">Stacks</a> in the CloudFormation User Guide.</p> <note> <p>You can list events for stacks that have failed to create or have been deleted by specifying the unique stack identifier (stack ID).</p> </note>',
      operationId: 'POST_DescribeStackEvents',
    },
  })
