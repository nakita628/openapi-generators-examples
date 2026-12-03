import { Elysia, t } from 'elysia'
import { ActionMonitorinstancesModel } from './model'

export const actionMonitorinstances = new Elysia()
  .get('/#Action=MonitorInstances', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionMonitorinstancesModel.GET_MonitorInstancesQuery,
    headers: ActionMonitorinstancesModel.GET_MonitorInstancesHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Enables detailed monitoring for a running instance. Otherwise, basic monitoring is enabled. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/using-cloudwatch.html">Monitor your instances using CloudWatch</a> in the <i>Amazon EC2 User Guide</i>.</p> <p>To disable detailed monitoring, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_UnmonitorInstances.html">UnmonitorInstances</a>.</p>',
      operationId: 'GET_MonitorInstances',
    },
  })
  .post('/#Action=MonitorInstances', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionMonitorinstancesModel.POST_MonitorInstancesQuery,
    headers: ActionMonitorinstancesModel.POST_MonitorInstancesHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Enables detailed monitoring for a running instance. Otherwise, basic monitoring is enabled. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/using-cloudwatch.html">Monitor your instances using CloudWatch</a> in the <i>Amazon EC2 User Guide</i>.</p> <p>To disable detailed monitoring, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_UnmonitorInstances.html">UnmonitorInstances</a>.</p>',
      operationId: 'POST_MonitorInstances',
    },
  })
