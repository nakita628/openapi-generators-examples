import { Elysia, t } from 'elysia'
import { ActionDeleteclustersecuritygroupModel } from './model'

export const actionDeleteclustersecuritygroup = new Elysia()
  .get('/#Action=DeleteClusterSecurityGroup', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeleteclustersecuritygroupModel.GET_DeleteClusterSecurityGroupQuery,
    headers: ActionDeleteclustersecuritygroupModel.GET_DeleteClusterSecurityGroupHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Deletes an Amazon Redshift security group.</p> <note> <p>You cannot delete a security group that is associated with any clusters. You cannot delete the default security group.</p> </note> <p> For information about managing security groups, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-security-groups.html">Amazon Redshift Cluster Security Groups</a> in the <i>Amazon Redshift Cluster Management Guide</i>.</p>',
      operationId: 'GET_DeleteClusterSecurityGroup',
    },
  })
  .post('/#Action=DeleteClusterSecurityGroup', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeleteclustersecuritygroupModel.POST_DeleteClusterSecurityGroupQuery,
    headers: ActionDeleteclustersecuritygroupModel.POST_DeleteClusterSecurityGroupHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Deletes an Amazon Redshift security group.</p> <note> <p>You cannot delete a security group that is associated with any clusters. You cannot delete the default security group.</p> </note> <p> For information about managing security groups, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-security-groups.html">Amazon Redshift Cluster Security Groups</a> in the <i>Amazon Redshift Cluster Management Guide</i>.</p>',
      operationId: 'POST_DeleteClusterSecurityGroup',
    },
  })
