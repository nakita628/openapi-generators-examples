import { Elysia, t } from 'elysia'
import { ActionEnablemetricscollectionModel } from './model'

export const actionEnablemetricscollection = new Elysia()
  .get('/#Action=EnableMetricsCollection', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionEnablemetricscollectionModel.GET_EnableMetricsCollectionQuery,
    headers: ActionEnablemetricscollectionModel.GET_EnableMetricsCollectionHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Enables group metrics collection for the specified Auto Scaling group.</p> <p>You can use these metrics to track changes in an Auto Scaling group and to set alarms on threshold values. You can view group metrics using the Amazon EC2 Auto Scaling console or the CloudWatch console. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-cloudwatch-monitoring.html">Monitor CloudWatch metrics for your Auto Scaling groups and instances</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
      operationId: 'GET_EnableMetricsCollection',
    },
  })
  .post('/#Action=EnableMetricsCollection', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionEnablemetricscollectionModel.POST_EnableMetricsCollectionQuery,
    headers: ActionEnablemetricscollectionModel.POST_EnableMetricsCollectionHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Enables group metrics collection for the specified Auto Scaling group.</p> <p>You can use these metrics to track changes in an Auto Scaling group and to set alarms on threshold values. You can view group metrics using the Amazon EC2 Auto Scaling console or the CloudWatch console. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-cloudwatch-monitoring.html">Monitor CloudWatch metrics for your Auto Scaling groups and instances</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
      operationId: 'POST_EnableMetricsCollection',
    },
  })
