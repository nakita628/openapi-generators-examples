import { Elysia, t } from 'elysia'
import {
  ErrorSchema,
  ReplicationSchema,
  ReplicationCreationRequestSchema,
  ReplicationUpdateRequestSchema,
  ReplicationsSchema,
} from '../../components/schemas'
import { ReplicationsModel } from './model'

export const replications = new Elysia()
  .model({
    Error: ErrorSchema,
    Replication: ReplicationSchema,
    ReplicationCreationRequest: ReplicationCreationRequestSchema,
    ReplicationUpdateRequest: ReplicationUpdateRequestSchema,
    Replications: ReplicationsSchema,
  })
  .get('/replications', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ReplicationsModel.GetReplicationsQuery,
    headers: ReplicationsModel.GetReplicationsHeaders,
    response: { 200: 'Replications', 404: 'Error', default: 'Error' },
    detail: {
      tags: ['Replications'],
      summary: 'List all replications',
      operationId: 'GetReplications',
    },
  })
  .post('/replications', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: ReplicationsModel.PostReplicationQuery,
    headers: ReplicationsModel.PostReplicationHeaders,
    body: 'ReplicationCreationRequest',
    response: { 201: 'Replication', 204: t.Void(), 400: 'Error', default: 'Error' },
    detail: {
      tags: ['Replications'],
      summary: 'Register a new replication',
      operationId: 'PostReplication',
    },
  })
  .get('/replications/:replicationID', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ReplicationsModel.GetReplicationByIDParams,
    headers: ReplicationsModel.GetReplicationByIDHeaders,
    response: { 200: 'Replication', 404: 'Error', default: 'Error' },
    detail: {
      tags: ['Replications'],
      summary: 'Retrieve a replication',
      operationId: 'GetReplicationByID',
    },
  })
  .delete('/replications/:replicationID', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ReplicationsModel.DeleteReplicationByIDParams,
    headers: ReplicationsModel.DeleteReplicationByIDHeaders,
    response: { 204: t.Void(), 404: 'Error', default: 'Error' },
    detail: {
      tags: ['Replications'],
      summary: 'Delete a replication',
      operationId: 'DeleteReplicationByID',
    },
  })
  .patch('/replications/:replicationID', ({ params, query, headers, body }) => { throw new Error('Not implemented') }, {
    params: ReplicationsModel.PatchReplicationByIDParams,
    query: ReplicationsModel.PatchReplicationByIDQuery,
    headers: ReplicationsModel.PatchReplicationByIDHeaders,
    body: 'ReplicationUpdateRequest',
    response: { 200: 'Replication', 204: t.Void(), 400: 'Error', 404: 'Error', default: 'Error' },
    detail: {
      tags: ['Replications'],
      summary: 'Update a replication',
      operationId: 'PatchReplicationByID',
    },
  })
  .post('/replications/:replicationID/validate', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ReplicationsModel.PostValidateReplicationByIDParams,
    headers: ReplicationsModel.PostValidateReplicationByIDHeaders,
    response: { 204: t.Void(), 400: 'Error', default: 'Error' },
    detail: {
      tags: ['Replications'],
      summary: 'Validate a replication',
      operationId: 'PostValidateReplicationByID',
    },
  })
