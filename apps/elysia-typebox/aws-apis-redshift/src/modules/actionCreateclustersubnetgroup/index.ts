import { Elysia, t } from 'elysia'
import { StringSchema, TagSchema } from '../../components/schemas'
import { ActionCreateclustersubnetgroupModel } from './model'

export const actionCreateclustersubnetgroup = new Elysia()
  .model({ String: StringSchema, Tag: TagSchema })
  .get('/#Action=CreateClusterSubnetGroup', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreateclustersubnetgroupModel.GET_CreateClusterSubnetGroupQuery,
    headers: ActionCreateclustersubnetgroupModel.GET_CreateClusterSubnetGroupHeaders,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
      485: t.Void(),
      486: t.Void(),
      487: t.Void(),
    },
    detail: {
      tags: [],
      description:
        '<p>Creates a new Amazon Redshift subnet group. You must provide a list of one or more subnets in your existing Amazon Virtual Private Cloud (Amazon VPC) when creating Amazon Redshift subnet group.</p> <p> For information about subnet groups, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-cluster-subnet-groups.html">Amazon Redshift Cluster Subnet Groups</a> in the <i>Amazon Redshift Cluster Management Guide</i>.</p>',
      operationId: 'GET_CreateClusterSubnetGroup',
    },
  })
  .post('/#Action=CreateClusterSubnetGroup', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreateclustersubnetgroupModel.POST_CreateClusterSubnetGroupQuery,
    headers: ActionCreateclustersubnetgroupModel.POST_CreateClusterSubnetGroupHeaders,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
      485: t.Void(),
      486: t.Void(),
      487: t.Void(),
    },
    detail: {
      tags: [],
      description:
        '<p>Creates a new Amazon Redshift subnet group. You must provide a list of one or more subnets in your existing Amazon Virtual Private Cloud (Amazon VPC) when creating Amazon Redshift subnet group.</p> <p> For information about subnet groups, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-cluster-subnet-groups.html">Amazon Redshift Cluster Subnet Groups</a> in the <i>Amazon Redshift Cluster Management Guide</i>.</p>',
      operationId: 'POST_CreateClusterSubnetGroup',
    },
  })
