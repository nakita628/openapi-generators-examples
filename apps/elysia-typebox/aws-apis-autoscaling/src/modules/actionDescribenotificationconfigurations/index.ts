import { Elysia, t } from 'elysia'
import { ActionDescribenotificationconfigurationsModel } from './model'

export const actionDescribenotificationconfigurations = new Elysia()
  .get('/#Action=DescribeNotificationConfigurations', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionDescribenotificationconfigurationsModel.GET_DescribeNotificationConfigurationsQuery,
    headers:
      ActionDescribenotificationconfigurationsModel.GET_DescribeNotificationConfigurationsHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        'Gets information about the Amazon SNS notifications that are configured for one or more Auto Scaling groups.',
      operationId: 'GET_DescribeNotificationConfigurations',
    },
  })
  .post('/#Action=DescribeNotificationConfigurations', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionDescribenotificationconfigurationsModel.POST_DescribeNotificationConfigurationsQuery,
    headers:
      ActionDescribenotificationconfigurationsModel.POST_DescribeNotificationConfigurationsHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        'Gets information about the Amazon SNS notifications that are configured for one or more Auto Scaling groups.',
      operationId: 'POST_DescribeNotificationConfigurations',
    },
  })
