import { Elysia, t } from 'elysia'
import { StringSchema, TagSchema } from '../../components/schemas'
import { ActionCreateclustersecuritygroupModel } from './model'

export const actionCreateclustersecuritygroup = new Elysia()
  .model({ String: StringSchema, Tag: TagSchema })
  .get('/#Action=CreateClusterSecurityGroup', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreateclustersecuritygroupModel.GET_CreateClusterSecurityGroupQuery,
    headers: ActionCreateclustersecuritygroupModel.GET_CreateClusterSecurityGroupHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void(), 483: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Creates a new Amazon Redshift security group. You use security groups to control access to non-VPC clusters.</p> <p> For information about managing security groups, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-security-groups.html">Amazon Redshift Cluster Security Groups</a> in the <i>Amazon Redshift Cluster Management Guide</i>.</p>',
      operationId: 'GET_CreateClusterSecurityGroup',
    },
  })
  .post('/#Action=CreateClusterSecurityGroup', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreateclustersecuritygroupModel.POST_CreateClusterSecurityGroupQuery,
    headers: ActionCreateclustersecuritygroupModel.POST_CreateClusterSecurityGroupHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void(), 483: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Creates a new Amazon Redshift security group. You use security groups to control access to non-VPC clusters.</p> <p> For information about managing security groups, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-security-groups.html">Amazon Redshift Cluster Security Groups</a> in the <i>Amazon Redshift Cluster Management Guide</i>.</p>',
      operationId: 'POST_CreateClusterSecurityGroup',
    },
  })
