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
        '<p>Forces a failover for a cluster.</p> <p>A failover for a cluster promotes one of the Amazon DocumentDB replicas (read-only instances) in the cluster to be the primary instance (the cluster writer).</p> <p>If the primary instance fails, Amazon DocumentDB automatically fails over to an Amazon DocumentDB replica, if one exists. You can force a failover when you want to simulate a failure of a primary instance for testing.</p>',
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
        '<p>Forces a failover for a cluster.</p> <p>A failover for a cluster promotes one of the Amazon DocumentDB replicas (read-only instances) in the cluster to be the primary instance (the cluster writer).</p> <p>If the primary instance fails, Amazon DocumentDB automatically fails over to an Amazon DocumentDB replica, if one exists. You can force a failover when you want to simulate a failure of a primary instance for testing.</p>',
      operationId: 'POST_FailoverDBCluster',
    },
  })
