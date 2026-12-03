import { Elysia, t } from 'elysia'
import { ActionDescribeinstanceeventnotificationattributesModel } from './model'

export const actionDescribeinstanceeventnotificationattributes = new Elysia()
  .get('/#Action=DescribeInstanceEventNotificationAttributes', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionDescribeinstanceeventnotificationattributesModel.GET_DescribeInstanceEventNotificationAttributesQuery,
    headers:
      ActionDescribeinstanceeventnotificationattributesModel.GET_DescribeInstanceEventNotificationAttributesHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Describes the tag keys that are registered to appear in scheduled event notifications for resources in the current Region.',
      operationId: 'GET_DescribeInstanceEventNotificationAttributes',
    },
  })
  .post('/#Action=DescribeInstanceEventNotificationAttributes', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionDescribeinstanceeventnotificationattributesModel.POST_DescribeInstanceEventNotificationAttributesQuery,
    headers:
      ActionDescribeinstanceeventnotificationattributesModel.POST_DescribeInstanceEventNotificationAttributesHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Describes the tag keys that are registered to appear in scheduled event notifications for resources in the current Region.',
      operationId: 'POST_DescribeInstanceEventNotificationAttributes',
    },
  })
