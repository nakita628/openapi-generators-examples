import { Elysia, t } from 'elysia'
import {
  ErrorSchema,
  RigSchema,
  RigCapacityChangeSchema,
  RigErrorSchema,
  RigInstanceSchema,
} from '../../components/schemas'
import { ClustersModel } from './model'

export const clusters = new Elysia()
  .model({
    Error: ErrorSchema,
    Rig: RigSchema,
    RigCapacityChange: RigCapacityChangeSchema,
    RigError: RigErrorSchema,
    RigInstance: RigInstanceSchema,
  })
  .get('/clusters/:clusterID/rigs', ({ params }) => { throw new Error('Not implemented') }, {
    params: ClustersModel.getClustersByClusterIDRigsParams,
    response: {
      200: ClustersModel.getClustersByClusterIDRigsResponse200,
      401: 'Error',
      404: 'Error',
      429: 'Error',
      500: 'Error',
      501: 'Error',
    },
    detail: {
      tags: ['admin'],
      summary: 'List rigs of a cluster',
      description:
        'List the orchestrator node pools ("rigs") of a cluster with a snapshot of their scaling groups. Forwarded to the cluster\'s edge service; a cluster with no rig management configured returns an empty list, and the local cluster answers 501.\n',
      operationId: 'getClustersByClusterIDRigs',
      security: [{ AdminApiKeyAuth: [] }, { AdminJWTAuth: [] }],
    },
  })
  .put('/clusters/:clusterID/rigs/:rigID/capacity', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ClustersModel.putClustersByClusterIDRigsByRigIDCapacityParams,
    body: 'RigCapacityChange',
    response: {
      202: t.Void(),
      400: 'Error',
      401: 'Error',
      404: 'Error',
      409: 'Error',
      429: 'Error',
      500: 'Error',
      501: 'Error',
    },
    detail: {
      tags: ['admin'],
      summary: 'Set the capacity of a rig',
      description:
        "Set the desired instance count on the rig's scaling group. The value is passed to the cloud provider unchanged; violations of the group's bounds or conflicting concurrent operations surface as errors.\n",
      operationId: 'putClustersByClusterIDRigsByRigIDCapacity',
      security: [{ AdminApiKeyAuth: [] }, { AdminJWTAuth: [] }],
    },
  })
  .delete('/clusters/:clusterID/rigs/instances/:instanceID', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ClustersModel.deleteClustersByClusterIDRigsInstancesByInstanceIDParams,
    query: ClustersModel.deleteClustersByClusterIDRigsInstancesByInstanceIDQuery,
    response: {
      202: t.Void(),
      400: 'Error',
      401: 'Error',
      404: 'Error',
      409: 'Error',
      429: 'Error',
      500: 'Error',
      501: 'Error',
    },
    detail: {
      tags: ['admin'],
      summary: 'Terminate an instance of a rig',
      description:
        "Terminate an instance in whichever rig's scaling group it belongs to. The caller chooses whether the rig shrinks or the instance is replaced.\n",
      operationId: 'deleteClustersByClusterIDRigsInstancesByInstanceID',
      security: [{ AdminApiKeyAuth: [] }, { AdminJWTAuth: [] }],
    },
  })
  .get('/clusters/:clusterID/rigs/:rigID/instances', ({ params }) => { throw new Error('Not implemented') }, {
    params: ClustersModel.getClustersByClusterIDRigsByRigIDInstancesParams,
    response: {
      200: ClustersModel.getClustersByClusterIDRigsByRigIDInstancesResponse200,
      400: 'Error',
      401: 'Error',
      404: 'Error',
      429: 'Error',
      500: 'Error',
      501: 'Error',
    },
    detail: {
      tags: ['admin'],
      summary: 'List the instances attached to a rig',
      description:
        "List the instances attached to the rig's scaling group with their creation time and transition state, sorted by instance ID.\n",
      operationId: 'getClustersByClusterIDRigsByRigIDInstances',
      security: [{ AdminApiKeyAuth: [] }, { AdminJWTAuth: [] }],
    },
  })
  .get('/clusters/:clusterID/rigs/:rigID/errors', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ClustersModel.getClustersByClusterIDRigsByRigIDErrorsParams,
    query: ClustersModel.getClustersByClusterIDRigsByRigIDErrorsQuery,
    response: {
      200: ClustersModel.getClustersByClusterIDRigsByRigIDErrorsResponse200,
      400: 'Error',
      401: 'Error',
      404: 'Error',
      429: 'Error',
      500: 'Error',
      501: 'Error',
    },
    detail: {
      tags: ['admin'],
      summary: 'List recent scaling errors of a rig',
      description:
        "List recent scaling errors on the rig's scaling group (e.g. failed instance creations due to resource exhaustion), newest first.\n",
      operationId: 'getClustersByClusterIDRigsByRigIDErrors',
      security: [{ AdminApiKeyAuth: [] }, { AdminJWTAuth: [] }],
    },
  })
