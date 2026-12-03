import { Elysia, t } from 'elysia'
import { ActionRevokeclustersecuritygroupingressModel } from './model'

export const actionRevokeclustersecuritygroupingress = new Elysia()
  .get('/#Action=RevokeClusterSecurityGroupIngress', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionRevokeclustersecuritygroupingressModel.GET_RevokeClusterSecurityGroupIngressQuery,
    headers:
      ActionRevokeclustersecuritygroupingressModel.GET_RevokeClusterSecurityGroupIngressHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        'Revokes an ingress rule in an Amazon Redshift security group for a previously authorized IP range or Amazon EC2 security group. To add an ingress rule, see <a>AuthorizeClusterSecurityGroupIngress</a>. For information about managing security groups, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-security-groups.html">Amazon Redshift Cluster Security Groups</a> in the <i>Amazon Redshift Cluster Management Guide</i>. ',
      operationId: 'GET_RevokeClusterSecurityGroupIngress',
    },
  })
  .post('/#Action=RevokeClusterSecurityGroupIngress', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionRevokeclustersecuritygroupingressModel.POST_RevokeClusterSecurityGroupIngressQuery,
    headers:
      ActionRevokeclustersecuritygroupingressModel.POST_RevokeClusterSecurityGroupIngressHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        'Revokes an ingress rule in an Amazon Redshift security group for a previously authorized IP range or Amazon EC2 security group. To add an ingress rule, see <a>AuthorizeClusterSecurityGroupIngress</a>. For information about managing security groups, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-security-groups.html">Amazon Redshift Cluster Security Groups</a> in the <i>Amazon Redshift Cluster Management Guide</i>. ',
      operationId: 'POST_RevokeClusterSecurityGroupIngress',
    },
  })
