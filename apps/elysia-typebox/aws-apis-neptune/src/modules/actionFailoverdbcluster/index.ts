import { Elysia, t } from 'elysia'
import { ActionFailoverdbclusterModel } from './model'

export const actionFailoverdbcluster = new Elysia()
  .get('/#Action=FailoverDBCluster', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionFailoverdbclusterModel.GET_FailoverDBClusterQuery,
    headers: ActionFailoverdbclusterModel.GET_FailoverDBClusterHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Forces a failover for a DB cluster.</p> <p>A failover for a DB cluster promotes one of the Read Replicas (read-only instances) in the DB cluster to be the primary instance (the cluster writer).</p> <p>Amazon Neptune will automatically fail over to a Read Replica, if one exists, when the primary instance fails. You can force a failover when you want to simulate a failure of a primary instance for testing. Because each instance in a DB cluster has its own endpoint address, you will need to clean up and re-establish any existing connections that use those endpoint addresses when the failover is complete.</p>',
      operationId: 'GET_FailoverDBCluster',
    },
  })
  .post('/#Action=FailoverDBCluster', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionFailoverdbclusterModel.POST_FailoverDBClusterQuery,
    headers: ActionFailoverdbclusterModel.POST_FailoverDBClusterHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Forces a failover for a DB cluster.</p> <p>A failover for a DB cluster promotes one of the Read Replicas (read-only instances) in the DB cluster to be the primary instance (the cluster writer).</p> <p>Amazon Neptune will automatically fail over to a Read Replica, if one exists, when the primary instance fails. You can force a failover when you want to simulate a failure of a primary instance for testing. Because each instance in a DB cluster has its own endpoint address, you will need to clean up and re-establish any existing connections that use those endpoint addresses when the failover is complete.</p>',
      operationId: 'POST_FailoverDBCluster',
    },
  })
