import { Elysia, t } from 'elysia'
import { ActionDescribeautoscalingnotificationtypesModel } from './model'

export const actionDescribeautoscalingnotificationtypes = new Elysia()
  .get('/#Action=DescribeAutoScalingNotificationTypes', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionDescribeautoscalingnotificationtypesModel.GET_DescribeAutoScalingNotificationTypesQuery,
    headers:
      ActionDescribeautoscalingnotificationtypesModel.GET_DescribeAutoScalingNotificationTypesHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        'Describes the notification types that are supported by Amazon EC2 Auto Scaling.',
      operationId: 'GET_DescribeAutoScalingNotificationTypes',
    },
  })
  .post('/#Action=DescribeAutoScalingNotificationTypes', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionDescribeautoscalingnotificationtypesModel.POST_DescribeAutoScalingNotificationTypesQuery,
    headers:
      ActionDescribeautoscalingnotificationtypesModel.POST_DescribeAutoScalingNotificationTypesHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        'Describes the notification types that are supported by Amazon EC2 Auto Scaling.',
      operationId: 'POST_DescribeAutoScalingNotificationTypes',
    },
  })
