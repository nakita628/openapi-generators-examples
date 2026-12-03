import { Elysia, t } from 'elysia'
import { ActionUnmonitorinstancesModel } from './model'

export const actionUnmonitorinstances = new Elysia()
  .get('/#Action=UnmonitorInstances', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionUnmonitorinstancesModel.GET_UnmonitorInstancesQuery,
    headers: ActionUnmonitorinstancesModel.GET_UnmonitorInstancesHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Disables detailed monitoring for a running instance. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/using-cloudwatch.html">Monitoring your instances and volumes</a> in the <i>Amazon EC2 User Guide</i>.',
      operationId: 'GET_UnmonitorInstances',
    },
  })
  .post('/#Action=UnmonitorInstances', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionUnmonitorinstancesModel.POST_UnmonitorInstancesQuery,
    headers: ActionUnmonitorinstancesModel.POST_UnmonitorInstancesHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Disables detailed monitoring for a running instance. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/using-cloudwatch.html">Monitoring your instances and volumes</a> in the <i>Amazon EC2 User Guide</i>.',
      operationId: 'POST_UnmonitorInstances',
    },
  })
