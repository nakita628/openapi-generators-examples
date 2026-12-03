import { Elysia, t } from 'elysia'
import { StringSchema, TagSchema } from '../../components/schemas'
import { ActionCreateclusterModel } from './model'

export const actionCreatecluster = new Elysia()
  .model({ String: StringSchema, Tag: TagSchema })
  .get('/#Action=CreateCluster', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreateclusterModel.GET_CreateClusterQuery,
    headers: ActionCreateclusterModel.GET_CreateClusterHeaders,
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
      488: t.Void(),
      489: t.Void(),
      490: t.Void(),
      491: t.Void(),
      492: t.Void(),
      493: t.Void(),
      494: t.Void(),
      495: t.Void(),
      496: t.Void(),
      497: t.Void(),
      498: t.Void(),
      499: t.Void(),
      500: t.Void(),
      501: t.Void(),
    },
    detail: {
      tags: [],
      description:
        '<p>Creates a new cluster with the specified parameters.</p> <p>To create a cluster in Virtual Private Cloud (VPC), you must provide a cluster subnet group name. The cluster subnet group identifies the subnets of your VPC that Amazon Redshift uses when creating the cluster. For more information about managing clusters, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-clusters.html">Amazon Redshift Clusters</a> in the <i>Amazon Redshift Cluster Management Guide</i>.</p>',
      operationId: 'GET_CreateCluster',
    },
  })
  .post('/#Action=CreateCluster', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreateclusterModel.POST_CreateClusterQuery,
    headers: ActionCreateclusterModel.POST_CreateClusterHeaders,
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
      488: t.Void(),
      489: t.Void(),
      490: t.Void(),
      491: t.Void(),
      492: t.Void(),
      493: t.Void(),
      494: t.Void(),
      495: t.Void(),
      496: t.Void(),
      497: t.Void(),
      498: t.Void(),
      499: t.Void(),
      500: t.Void(),
      501: t.Void(),
    },
    detail: {
      tags: [],
      description:
        '<p>Creates a new cluster with the specified parameters.</p> <p>To create a cluster in Virtual Private Cloud (VPC), you must provide a cluster subnet group name. The cluster subnet group identifies the subnets of your VPC that Amazon Redshift uses when creating the cluster. For more information about managing clusters, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-clusters.html">Amazon Redshift Clusters</a> in the <i>Amazon Redshift Cluster Management Guide</i>.</p>',
      operationId: 'POST_CreateCluster',
    },
  })
