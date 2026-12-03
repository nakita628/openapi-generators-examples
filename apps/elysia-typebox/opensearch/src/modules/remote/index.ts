import { Elysia } from 'elysia'
import {
  CommonDurationSchema,
  ClusterRemoteInfoClusterRemoteInfoSchema,
  ClusterRemoteInfoClusterRemoteProxyInfoSchema,
  ClusterRemoteInfoClusterRemoteSniffInfoSchema,
} from '../../components/schemas'
import { RemoteModel } from './model'

export const remote = new Elysia()
  .model({
    CommonDuration: CommonDurationSchema,
    ClusterRemoteInfoClusterRemoteInfo: ClusterRemoteInfoClusterRemoteInfoSchema,
    ClusterRemoteInfoClusterRemoteProxyInfo: ClusterRemoteInfoClusterRemoteProxyInfoSchema,
    ClusterRemoteInfoClusterRemoteSniffInfo: ClusterRemoteInfoClusterRemoteSniffInfoSchema,
  })
  .get('/_remote/info', ({ query }) => { throw new Error('Not implemented') }, {
    query: RemoteModel.clusterRemoteInfo0Query,
    response: { 200: RemoteModel.clusterRemoteInfo0Response200 },
    detail: {
      tags: [],
      description: 'Returns the information about configured remote clusters.',
      operationId: 'cluster.remote_info.0',
    },
  })
