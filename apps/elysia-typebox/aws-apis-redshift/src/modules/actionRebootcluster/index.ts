import { Elysia, t } from 'elysia'
import { ActionRebootclusterModel } from './model'

export const actionRebootcluster = new Elysia()
  .get('/#Action=RebootCluster', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionRebootclusterModel.GET_RebootClusterQuery,
    headers: ActionRebootclusterModel.GET_RebootClusterHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        'Reboots a cluster. This action is taken as soon as possible. It results in a momentary outage to the cluster, during which the cluster status is set to <code>rebooting</code>. A cluster event is created when the reboot is completed. Any pending cluster modifications (see <a>ModifyCluster</a>) are applied at this reboot. For more information about managing clusters, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-clusters.html">Amazon Redshift Clusters</a> in the <i>Amazon Redshift Cluster Management Guide</i>. ',
      operationId: 'GET_RebootCluster',
    },
  })
  .post('/#Action=RebootCluster', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionRebootclusterModel.POST_RebootClusterQuery,
    headers: ActionRebootclusterModel.POST_RebootClusterHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        'Reboots a cluster. This action is taken as soon as possible. It results in a momentary outage to the cluster, during which the cluster status is set to <code>rebooting</code>. A cluster event is created when the reboot is completed. Any pending cluster modifications (see <a>ModifyCluster</a>) are applied at this reboot. For more information about managing clusters, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-clusters.html">Amazon Redshift Clusters</a> in the <i>Amazon Redshift Cluster Management Guide</i>. ',
      operationId: 'POST_RebootCluster',
    },
  })
