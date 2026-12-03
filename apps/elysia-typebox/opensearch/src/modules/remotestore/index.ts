import { Elysia } from 'elysia'
import {
  RemoteStoreCommonRemoteStoreRestoreInfoSchema,
  RemoteStoreCommonRemoteStoreRestoreShardsInfoSchema,
} from '../../components/schemas'
import { RemotestoreModel } from './model'

export const remotestore = new Elysia()
  .model({
    RemoteStoreCommonRemoteStoreRestoreInfo: RemoteStoreCommonRemoteStoreRestoreInfoSchema,
    RemoteStoreCommonRemoteStoreRestoreShardsInfo:
      RemoteStoreCommonRemoteStoreRestoreShardsInfoSchema,
  })
  .post('/_remotestore/_restore', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: RemotestoreModel.remoteStoreRestore0Query,
    body: RemotestoreModel.remoteStoreRestore0Body,
    response: { 200: RemotestoreModel.remoteStoreRestore0Response200 },
    detail: {
      tags: [],
      description: 'Restores from remote store.',
      operationId: 'remote_store.restore.0',
    },
  })
