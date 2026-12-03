import { Elysia, t } from 'elysia'
import { ActionDescribeeventsModel } from './model'

export const actionDescribeevents = new Elysia()
  .get('/#Action=DescribeEvents', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribeeventsModel.GET_DescribeEventsQuery,
    headers: ActionDescribeeventsModel.GET_DescribeEventsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Returns list of event descriptions matching criteria up to the last 6 weeks.</p> <note> <p>This action returns the most recent 1,000 events from the specified <code>NextToken</code>.</p> </note>',
      operationId: 'GET_DescribeEvents',
    },
  })
  .post('/#Action=DescribeEvents', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribeeventsModel.POST_DescribeEventsQuery,
    headers: ActionDescribeeventsModel.POST_DescribeEventsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Returns list of event descriptions matching criteria up to the last 6 weeks.</p> <note> <p>This action returns the most recent 1,000 events from the specified <code>NextToken</code>.</p> </note>',
      operationId: 'POST_DescribeEvents',
    },
  })
