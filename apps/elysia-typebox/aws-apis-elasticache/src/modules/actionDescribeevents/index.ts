import { Elysia, t } from 'elysia'
import { ActionDescribeeventsModel } from './model'

export const actionDescribeevents = new Elysia()
  .get('/#Action=DescribeEvents', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribeeventsModel.GET_DescribeEventsQuery,
    headers: ActionDescribeeventsModel.GET_DescribeEventsHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        "<p>Returns events related to clusters, cache security groups, and cache parameter groups. You can obtain events specific to a particular cluster, cache security group, or cache parameter group by providing the name as a parameter.</p> <p>By default, only the events occurring within the last hour are returned; however, you can retrieve up to 14 days' worth of events if necessary.</p>",
      operationId: 'GET_DescribeEvents',
    },
  })
  .post('/#Action=DescribeEvents', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribeeventsModel.POST_DescribeEventsQuery,
    headers: ActionDescribeeventsModel.POST_DescribeEventsHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        "<p>Returns events related to clusters, cache security groups, and cache parameter groups. You can obtain events specific to a particular cluster, cache security group, or cache parameter group by providing the name as a parameter.</p> <p>By default, only the events occurring within the last hour are returned; however, you can retrieve up to 14 days' worth of events if necessary.</p>",
      operationId: 'POST_DescribeEvents',
    },
  })
