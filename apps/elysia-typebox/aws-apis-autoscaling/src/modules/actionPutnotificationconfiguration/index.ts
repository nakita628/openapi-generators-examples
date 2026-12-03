import { Elysia, t } from 'elysia'
import { ActionPutnotificationconfigurationModel } from './model'

export const actionPutnotificationconfiguration = new Elysia()
  .get('/#Action=PutNotificationConfiguration', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionPutnotificationconfigurationModel.GET_PutNotificationConfigurationQuery,
    headers: ActionPutnotificationconfigurationModel.GET_PutNotificationConfigurationHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Configures an Auto Scaling group to send notifications when specified events take place. Subscribers to the specified topic can have messages delivered to an endpoint such as a web server or an email address.</p> <p>This configuration overwrites any existing configuration.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/ASGettingNotifications.html">Getting Amazon SNS notifications when your Auto Scaling group scales</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p> <p>If you exceed your maximum limit of SNS topics, which is 10 per Auto Scaling group, the call fails.</p>',
      operationId: 'GET_PutNotificationConfiguration',
    },
  })
  .post('/#Action=PutNotificationConfiguration', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionPutnotificationconfigurationModel.POST_PutNotificationConfigurationQuery,
    headers: ActionPutnotificationconfigurationModel.POST_PutNotificationConfigurationHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Configures an Auto Scaling group to send notifications when specified events take place. Subscribers to the specified topic can have messages delivered to an endpoint such as a web server or an email address.</p> <p>This configuration overwrites any existing configuration.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/ASGettingNotifications.html">Getting Amazon SNS notifications when your Auto Scaling group scales</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p> <p>If you exceed your maximum limit of SNS topics, which is 10 per Auto Scaling group, the call fails.</p>',
      operationId: 'POST_PutNotificationConfiguration',
    },
  })
