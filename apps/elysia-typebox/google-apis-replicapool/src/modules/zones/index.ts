import { Elysia, t } from 'elysia'
import {
  AccessConfigSchema,
  ActionSchema,
  DiskAttachmentSchema,
  EnvVariableSchema,
  ExistingDiskSchema,
  HealthCheckSchema,
  LabelSchema,
  MetadataSchema,
  MetadataItemSchema,
  NetworkInterfaceSchema,
  NewDiskSchema,
  NewDiskInitializeParamsSchema,
  PoolSchema,
  PoolsDeleteRequestSchema,
  ReplicasDeleteRequestSchema,
  ServiceAccountSchema,
  TagSchema,
  TemplateSchema,
  VmParamsSchema,
} from '../../components/schemas'
import { ZonesModel } from './model'

export const zones = new Elysia()
  .model({
    AccessConfig: AccessConfigSchema,
    Action: ActionSchema,
    DiskAttachment: DiskAttachmentSchema,
    EnvVariable: EnvVariableSchema,
    ExistingDisk: ExistingDiskSchema,
    HealthCheck: HealthCheckSchema,
    Label: LabelSchema,
    Metadata: MetadataSchema,
    MetadataItem: MetadataItemSchema,
    NetworkInterface: NetworkInterfaceSchema,
    NewDisk: NewDiskSchema,
    NewDiskInitializeParams: NewDiskInitializeParamsSchema,
    Pool: PoolSchema,
    PoolsDeleteRequest: PoolsDeleteRequestSchema,
    ReplicasDeleteRequest: ReplicasDeleteRequestSchema,
    ServiceAccount: ServiceAccountSchema,
    Tag: TagSchema,
    Template: TemplateSchema,
    VmParams: VmParamsSchema,
  })
  .get('/:projectName/zones/:zone/pools', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ZonesModel.replicapoolPoolsListParams,
    query: ZonesModel.replicapoolPoolsListQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['pools'],
      description: 'List all replica pools.',
      operationId: 'replicapool.pools.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/ndev.cloudman'],
          Oauth2c: ['https://www.googleapis.com/auth/ndev.cloudman'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/ndev.cloudman.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/ndev.cloudman.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/replicapool'],
          Oauth2c: ['https://www.googleapis.com/auth/replicapool'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/replicapool.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/replicapool.readonly'],
        },
      ],
    },
  })
  .post('/:projectName/zones/:zone/pools', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ZonesModel.replicapoolPoolsInsertParams,
    query: ZonesModel.replicapoolPoolsInsertQuery,
    body: 'Pool',
    response: { 200: t.Void() },
    detail: {
      tags: ['pools'],
      description: 'Inserts a new replica pool.',
      operationId: 'replicapool.pools.insert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/ndev.cloudman'],
          Oauth2c: ['https://www.googleapis.com/auth/ndev.cloudman'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/replicapool'],
          Oauth2c: ['https://www.googleapis.com/auth/replicapool'],
        },
      ],
    },
  })
  .get('/:projectName/zones/:zone/pools/:poolName', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ZonesModel.replicapoolPoolsGetParams,
    query: ZonesModel.replicapoolPoolsGetQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['pools'],
      description: 'Gets information about a single replica pool.',
      operationId: 'replicapool.pools.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/ndev.cloudman'],
          Oauth2c: ['https://www.googleapis.com/auth/ndev.cloudman'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/ndev.cloudman.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/ndev.cloudman.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/replicapool'],
          Oauth2c: ['https://www.googleapis.com/auth/replicapool'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/replicapool.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/replicapool.readonly'],
        },
      ],
    },
  })
  .post('/:projectName/zones/:zone/pools/:poolName', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ZonesModel.replicapoolPoolsDeleteParams,
    query: ZonesModel.replicapoolPoolsDeleteQuery,
    body: 'PoolsDeleteRequest',
    response: { 200: t.Void() },
    detail: {
      tags: ['pools'],
      description: 'Deletes a replica pool.',
      operationId: 'replicapool.pools.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/ndev.cloudman'],
          Oauth2c: ['https://www.googleapis.com/auth/ndev.cloudman'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/replicapool'],
          Oauth2c: ['https://www.googleapis.com/auth/replicapool'],
        },
      ],
    },
  })
  .get('/:projectName/zones/:zone/pools/:poolName/replicas', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ZonesModel.replicapoolReplicasListParams,
    query: ZonesModel.replicapoolReplicasListQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['replicas'],
      description: 'Lists all replicas in a pool.',
      operationId: 'replicapool.replicas.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/ndev.cloudman'],
          Oauth2c: ['https://www.googleapis.com/auth/ndev.cloudman'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/ndev.cloudman.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/ndev.cloudman.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/replicapool'],
          Oauth2c: ['https://www.googleapis.com/auth/replicapool'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/replicapool.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/replicapool.readonly'],
        },
      ],
    },
  })
  .get(
    '/:projectName/zones/:zone/pools/:poolName/replicas/:replicaName',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ZonesModel.replicapoolReplicasGetParams,
      query: ZonesModel.replicapoolReplicasGetQuery,
      response: { 200: t.Void() },
      detail: {
        tags: ['replicas'],
        description: 'Gets information about a specific replica.',
        operationId: 'replicapool.replicas.get',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/ndev.cloudman'],
            Oauth2c: ['https://www.googleapis.com/auth/ndev.cloudman'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/ndev.cloudman.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/ndev.cloudman.readonly'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/replicapool'],
            Oauth2c: ['https://www.googleapis.com/auth/replicapool'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/replicapool.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/replicapool.readonly'],
          },
        ],
      },
    },
  )
  .post(
    '/:projectName/zones/:zone/pools/:poolName/replicas/:replicaName',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ZonesModel.replicapoolReplicasDeleteParams,
      query: ZonesModel.replicapoolReplicasDeleteQuery,
      body: 'ReplicasDeleteRequest',
      response: { 200: t.Void() },
      detail: {
        tags: ['replicas'],
        description: 'Deletes a replica from the pool.',
        operationId: 'replicapool.replicas.delete',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/ndev.cloudman'],
            Oauth2c: ['https://www.googleapis.com/auth/ndev.cloudman'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/replicapool'],
            Oauth2c: ['https://www.googleapis.com/auth/replicapool'],
          },
        ],
      },
    },
  )
  .post(
    '/:projectName/zones/:zone/pools/:poolName/replicas/:replicaName/restart',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ZonesModel.replicapoolReplicasRestartParams,
      query: ZonesModel.replicapoolReplicasRestartQuery,
      response: { 200: t.Void() },
      detail: {
        tags: ['replicas'],
        description: 'Restarts a replica in a pool.',
        operationId: 'replicapool.replicas.restart',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/ndev.cloudman'],
            Oauth2c: ['https://www.googleapis.com/auth/ndev.cloudman'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/replicapool'],
            Oauth2c: ['https://www.googleapis.com/auth/replicapool'],
          },
        ],
      },
    },
  )
  .post('/:projectName/zones/:zone/pools/:poolName/resize', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ZonesModel.replicapoolPoolsResizeParams,
    query: ZonesModel.replicapoolPoolsResizeQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['pools'],
      description:
        'Resize a pool. This is an asynchronous operation, and multiple overlapping resize requests can be made. Replica Pools will use the information from the last resize request.',
      operationId: 'replicapool.pools.resize',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/ndev.cloudman'],
          Oauth2c: ['https://www.googleapis.com/auth/ndev.cloudman'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/replicapool'],
          Oauth2c: ['https://www.googleapis.com/auth/replicapool'],
        },
      ],
    },
  })
  .post(
    '/:projectName/zones/:zone/pools/:poolName/updateTemplate',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ZonesModel.replicapoolPoolsUpdatetemplateParams,
      query: ZonesModel.replicapoolPoolsUpdatetemplateQuery,
      body: 'Template',
      response: { 200: t.Void() },
      detail: {
        tags: ['pools'],
        description: 'Update the template used by the pool.',
        operationId: 'replicapool.pools.updatetemplate',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/ndev.cloudman'],
            Oauth2c: ['https://www.googleapis.com/auth/ndev.cloudman'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/replicapool'],
            Oauth2c: ['https://www.googleapis.com/auth/replicapool'],
          },
        ],
      },
    },
  )
