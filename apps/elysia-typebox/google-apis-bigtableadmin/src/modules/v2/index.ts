import { Elysia } from 'elysia'
import {
  AppProfileSchema,
  AutoscalingLimitsSchema,
  AutoscalingTargetsSchema,
  BackupSchema,
  BackupInfoSchema,
  ClusterSchema,
  ClusterAutoscalingConfigSchema,
  ClusterConfigSchema,
  ClusterStateSchema,
  ColumnFamilySchema,
  ColumnFamilyStatsSchema,
  CopyBackupRequestSchema,
  CreateInstanceRequestSchema,
  CreateTableRequestSchema,
  EmptySchema,
  EncryptionConfigSchema,
  EncryptionInfoSchema,
  GcRuleSchema,
  HotTabletSchema,
  InstanceSchema,
  IntersectionSchema,
  ListAppProfilesResponseSchema,
  ListBackupsResponseSchema,
  ListClustersResponseSchema,
  ListHotTabletsResponseSchema,
  ListInstancesResponseSchema,
  ListLocationsResponseSchema,
  ListOperationsResponseSchema,
  ListTablesResponseSchema,
  LocationSchema,
  MultiClusterRoutingUseAnySchema,
  OperationSchema,
  RestoreInfoSchema,
  RestoreTableRequestSchema,
  SingleClusterRoutingSchema,
  SplitSchema,
  StatusSchema,
  TableSchema,
  TableStatsSchema,
  UnionSchema,
} from '../../components/schemas'
import { V2Model } from './model'

export const v2 = new Elysia()
  .model({
    AppProfile: AppProfileSchema,
    AutoscalingLimits: AutoscalingLimitsSchema,
    AutoscalingTargets: AutoscalingTargetsSchema,
    Backup: BackupSchema,
    BackupInfo: BackupInfoSchema,
    Cluster: ClusterSchema,
    ClusterAutoscalingConfig: ClusterAutoscalingConfigSchema,
    ClusterConfig: ClusterConfigSchema,
    ClusterState: ClusterStateSchema,
    ColumnFamily: ColumnFamilySchema,
    ColumnFamilyStats: ColumnFamilyStatsSchema,
    CopyBackupRequest: CopyBackupRequestSchema,
    CreateInstanceRequest: CreateInstanceRequestSchema,
    CreateTableRequest: CreateTableRequestSchema,
    Empty: EmptySchema,
    EncryptionConfig: EncryptionConfigSchema,
    EncryptionInfo: EncryptionInfoSchema,
    GcRule: GcRuleSchema,
    HotTablet: HotTabletSchema,
    Instance: InstanceSchema,
    Intersection: IntersectionSchema,
    ListAppProfilesResponse: ListAppProfilesResponseSchema,
    ListBackupsResponse: ListBackupsResponseSchema,
    ListClustersResponse: ListClustersResponseSchema,
    ListHotTabletsResponse: ListHotTabletsResponseSchema,
    ListInstancesResponse: ListInstancesResponseSchema,
    ListLocationsResponse: ListLocationsResponseSchema,
    ListOperationsResponse: ListOperationsResponseSchema,
    ListTablesResponse: ListTablesResponseSchema,
    Location: LocationSchema,
    MultiClusterRoutingUseAny: MultiClusterRoutingUseAnySchema,
    Operation: OperationSchema,
    RestoreInfo: RestoreInfoSchema,
    RestoreTableRequest: RestoreTableRequestSchema,
    SingleClusterRouting: SingleClusterRoutingSchema,
    Split: SplitSchema,
    Status: StatusSchema,
    Table: TableSchema,
    TableStats: TableStatsSchema,
    Union: UnionSchema,
  })
  .get('/v2/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.bigtableadminProjectsLocationsGetParams,
    query: V2Model.bigtableadminProjectsLocationsGetQuery,
    response: { 200: 'Location' },
    detail: {
      tags: ['projects'],
      description: 'Gets information about a location.',
      operationId: 'bigtableadmin.projects.locations.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/bigtable.admin'],
          Oauth2c: ['https://www.googleapis.com/auth/bigtable.admin'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/bigtable.admin.cluster'],
          Oauth2c: ['https://www.googleapis.com/auth/bigtable.admin.cluster'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/bigtable.admin.instance'],
          Oauth2c: ['https://www.googleapis.com/auth/bigtable.admin.instance'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-bigtable.admin'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-bigtable.admin'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-bigtable.admin.cluster'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-bigtable.admin.cluster'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
        },
      ],
    },
  })
  .put('/v2/:parent', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.bigtableadminProjectsInstancesClustersUpdateParams,
    query: V2Model.bigtableadminProjectsInstancesClustersUpdateQuery,
    body: 'Cluster',
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description:
        'Updates a cluster within an instance. Note that UpdateCluster does not support updating cluster_config.cluster_autoscaling_config. In order to update it, you must use PartialUpdateCluster.',
      operationId: 'bigtableadmin.projects.instances.clusters.update',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/bigtable.admin'],
          Oauth2c: ['https://www.googleapis.com/auth/bigtable.admin'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/bigtable.admin.cluster'],
          Oauth2c: ['https://www.googleapis.com/auth/bigtable.admin.cluster'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/bigtable.admin.instance'],
          Oauth2c: ['https://www.googleapis.com/auth/bigtable.admin.instance'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-bigtable.admin'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-bigtable.admin'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-bigtable.admin.cluster'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-bigtable.admin.cluster'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .delete('/v2/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.bigtableadminProjectsInstancesTablesDeleteParams,
    query: V2Model.bigtableadminProjectsInstancesTablesDeleteQuery,
    response: { 200: 'Empty' },
    detail: {
      tags: ['projects'],
      description: 'Permanently deletes a specified table and all of its data.',
      operationId: 'bigtableadmin.projects.instances.tables.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/bigtable.admin'],
          Oauth2c: ['https://www.googleapis.com/auth/bigtable.admin'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/bigtable.admin.table'],
          Oauth2c: ['https://www.googleapis.com/auth/bigtable.admin.table'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-bigtable.admin'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-bigtable.admin'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-bigtable.admin.table'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-bigtable.admin.table'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .patch('/v2/:parent', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.bigtableadminProjectsInstancesTablesPatchParams,
    query: V2Model.bigtableadminProjectsInstancesTablesPatchQuery,
    body: 'Table',
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description: 'Updates a specified table.',
      operationId: 'bigtableadmin.projects.instances.tables.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/bigtable.admin'],
          Oauth2c: ['https://www.googleapis.com/auth/bigtable.admin'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/bigtable.admin.table'],
          Oauth2c: ['https://www.googleapis.com/auth/bigtable.admin.table'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-bigtable.admin'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-bigtable.admin'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-bigtable.admin.table'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-bigtable.admin.table'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v2/:parent/locations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.bigtableadminProjectsLocationsListParams,
    query: V2Model.bigtableadminProjectsLocationsListQuery,
    response: { 200: 'ListLocationsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists information about the supported locations for this service.',
      operationId: 'bigtableadmin.projects.locations.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/bigtable.admin'],
          Oauth2c: ['https://www.googleapis.com/auth/bigtable.admin'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/bigtable.admin.cluster'],
          Oauth2c: ['https://www.googleapis.com/auth/bigtable.admin.cluster'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/bigtable.admin.instance'],
          Oauth2c: ['https://www.googleapis.com/auth/bigtable.admin.instance'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-bigtable.admin'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-bigtable.admin'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-bigtable.admin.cluster'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-bigtable.admin.cluster'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
        },
      ],
    },
  })
  .get('/v2/:parent/operations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.bigtableadminOperationsProjectsOperationsListParams,
    query: V2Model.bigtableadminOperationsProjectsOperationsListQuery,
    response: { 200: 'ListOperationsResponse' },
    detail: {
      tags: ['operations'],
      description:
        "Lists operations that match the specified filter in the request. If the server doesn't support this method, it returns `UNIMPLEMENTED`.",
      operationId: 'bigtableadmin.operations.projects.operations.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/bigtable.admin'],
          Oauth2c: ['https://www.googleapis.com/auth/bigtable.admin'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/bigtable.admin.cluster'],
          Oauth2c: ['https://www.googleapis.com/auth/bigtable.admin.cluster'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/bigtable.admin.instance'],
          Oauth2c: ['https://www.googleapis.com/auth/bigtable.admin.instance'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-bigtable.admin'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-bigtable.admin'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-bigtable.admin.cluster'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-bigtable.admin.cluster'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
        },
      ],
    },
  })
  .get('/v2/:parent/appProfiles', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.bigtableadminProjectsInstancesAppProfilesListParams,
    query: V2Model.bigtableadminProjectsInstancesAppProfilesListQuery,
    response: { 200: 'ListAppProfilesResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists information about app profiles in an instance.',
      operationId: 'bigtableadmin.projects.instances.appProfiles.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/bigtable.admin'],
          Oauth2c: ['https://www.googleapis.com/auth/bigtable.admin'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/bigtable.admin.cluster'],
          Oauth2c: ['https://www.googleapis.com/auth/bigtable.admin.cluster'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/bigtable.admin.instance'],
          Oauth2c: ['https://www.googleapis.com/auth/bigtable.admin.instance'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-bigtable.admin'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-bigtable.admin'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-bigtable.admin.cluster'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-bigtable.admin.cluster'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v2/:parent/appProfiles', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.bigtableadminProjectsInstancesAppProfilesCreateParams,
    query: V2Model.bigtableadminProjectsInstancesAppProfilesCreateQuery,
    body: 'AppProfile',
    response: { 200: 'AppProfile' },
    detail: {
      tags: ['projects'],
      description: 'Creates an app profile within an instance.',
      operationId: 'bigtableadmin.projects.instances.appProfiles.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/bigtable.admin'],
          Oauth2c: ['https://www.googleapis.com/auth/bigtable.admin'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/bigtable.admin.cluster'],
          Oauth2c: ['https://www.googleapis.com/auth/bigtable.admin.cluster'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/bigtable.admin.instance'],
          Oauth2c: ['https://www.googleapis.com/auth/bigtable.admin.instance'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-bigtable.admin'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-bigtable.admin'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-bigtable.admin.cluster'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-bigtable.admin.cluster'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v2/:parent/backups', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.bigtableadminProjectsInstancesClustersBackupsListParams,
    query: V2Model.bigtableadminProjectsInstancesClustersBackupsListQuery,
    response: { 200: 'ListBackupsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists Cloud Bigtable backups. Returns both completed and pending backups.',
      operationId: 'bigtableadmin.projects.instances.clusters.backups.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/bigtable.admin'],
          Oauth2c: ['https://www.googleapis.com/auth/bigtable.admin'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/bigtable.admin.table'],
          Oauth2c: ['https://www.googleapis.com/auth/bigtable.admin.table'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-bigtable.admin'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-bigtable.admin'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-bigtable.admin.table'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-bigtable.admin.table'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v2/:parent/backups', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.bigtableadminProjectsInstancesClustersBackupsCreateParams,
    query: V2Model.bigtableadminProjectsInstancesClustersBackupsCreateQuery,
    body: 'Backup',
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description:
        'Starts creating a new Cloud Bigtable Backup. The returned backup long-running operation can be used to track creation of the backup. The metadata field type is CreateBackupMetadata. The response field type is Backup, if successful. Cancelling the returned operation will stop the creation and delete the backup.',
      operationId: 'bigtableadmin.projects.instances.clusters.backups.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/bigtable.admin'],
          Oauth2c: ['https://www.googleapis.com/auth/bigtable.admin'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/bigtable.admin.table'],
          Oauth2c: ['https://www.googleapis.com/auth/bigtable.admin.table'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-bigtable.admin'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-bigtable.admin'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-bigtable.admin.table'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-bigtable.admin.table'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v2/:parent/backups:copy', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.bigtableadminProjectsInstancesClustersBackupsCopyParams,
    query: V2Model.bigtableadminProjectsInstancesClustersBackupsCopyQuery,
    body: 'CopyBackupRequest',
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description:
        'Copy a Cloud Bigtable backup to a new backup in the destination cluster located in the destination instance and project.',
      operationId: 'bigtableadmin.projects.instances.clusters.backups.copy',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/bigtable.admin'],
          Oauth2c: ['https://www.googleapis.com/auth/bigtable.admin'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/bigtable.admin.table'],
          Oauth2c: ['https://www.googleapis.com/auth/bigtable.admin.table'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-bigtable.admin'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-bigtable.admin'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-bigtable.admin.table'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-bigtable.admin.table'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v2/:parent/clusters', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.bigtableadminProjectsInstancesClustersListParams,
    query: V2Model.bigtableadminProjectsInstancesClustersListQuery,
    response: { 200: 'ListClustersResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists information about clusters in an instance.',
      operationId: 'bigtableadmin.projects.instances.clusters.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/bigtable.admin'],
          Oauth2c: ['https://www.googleapis.com/auth/bigtable.admin'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/bigtable.admin.cluster'],
          Oauth2c: ['https://www.googleapis.com/auth/bigtable.admin.cluster'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/bigtable.admin.instance'],
          Oauth2c: ['https://www.googleapis.com/auth/bigtable.admin.instance'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-bigtable.admin'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-bigtable.admin'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-bigtable.admin.cluster'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-bigtable.admin.cluster'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
        },
      ],
    },
  })
  .post('/v2/:parent/clusters', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.bigtableadminProjectsInstancesClustersCreateParams,
    query: V2Model.bigtableadminProjectsInstancesClustersCreateQuery,
    body: 'Cluster',
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description:
        'Creates a cluster within an instance. Note that exactly one of Cluster.serve_nodes and Cluster.cluster_config.cluster_autoscaling_config can be set. If serve_nodes is set to non-zero, then the cluster is manually scaled. If cluster_config.cluster_autoscaling_config is non-empty, then autoscaling is enabled.',
      operationId: 'bigtableadmin.projects.instances.clusters.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/bigtable.admin'],
          Oauth2c: ['https://www.googleapis.com/auth/bigtable.admin'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/bigtable.admin.cluster'],
          Oauth2c: ['https://www.googleapis.com/auth/bigtable.admin.cluster'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/bigtable.admin.instance'],
          Oauth2c: ['https://www.googleapis.com/auth/bigtable.admin.instance'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-bigtable.admin'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-bigtable.admin'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-bigtable.admin.cluster'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-bigtable.admin.cluster'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v2/:parent/hotTablets', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.bigtableadminProjectsInstancesClustersHotTabletsListParams,
    query: V2Model.bigtableadminProjectsInstancesClustersHotTabletsListQuery,
    response: { 200: 'ListHotTabletsResponse' },
    detail: {
      tags: ['projects'],
      description:
        'Lists hot tablets in a cluster, within the time range provided. Hot tablets are ordered based on CPU usage.',
      operationId: 'bigtableadmin.projects.instances.clusters.hotTablets.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/bigtable.admin'],
          Oauth2c: ['https://www.googleapis.com/auth/bigtable.admin'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/bigtable.admin.cluster'],
          Oauth2c: ['https://www.googleapis.com/auth/bigtable.admin.cluster'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/bigtable.admin.instance'],
          Oauth2c: ['https://www.googleapis.com/auth/bigtable.admin.instance'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-bigtable.admin'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-bigtable.admin'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-bigtable.admin.cluster'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-bigtable.admin.cluster'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v2/:parent/instances', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.bigtableadminProjectsInstancesListParams,
    query: V2Model.bigtableadminProjectsInstancesListQuery,
    response: { 200: 'ListInstancesResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists information about instances in a project.',
      operationId: 'bigtableadmin.projects.instances.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/bigtable.admin'],
          Oauth2c: ['https://www.googleapis.com/auth/bigtable.admin'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/bigtable.admin.cluster'],
          Oauth2c: ['https://www.googleapis.com/auth/bigtable.admin.cluster'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/bigtable.admin.instance'],
          Oauth2c: ['https://www.googleapis.com/auth/bigtable.admin.instance'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-bigtable.admin'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-bigtable.admin'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-bigtable.admin.cluster'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-bigtable.admin.cluster'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
        },
      ],
    },
  })
  .post('/v2/:parent/instances', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.bigtableadminProjectsInstancesCreateParams,
    query: V2Model.bigtableadminProjectsInstancesCreateQuery,
    body: 'CreateInstanceRequest',
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description:
        'Create an instance within a project. Note that exactly one of Cluster.serve_nodes and Cluster.cluster_config.cluster_autoscaling_config can be set. If serve_nodes is set to non-zero, then the cluster is manually scaled. If cluster_config.cluster_autoscaling_config is non-empty, then autoscaling is enabled.',
      operationId: 'bigtableadmin.projects.instances.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/bigtable.admin'],
          Oauth2c: ['https://www.googleapis.com/auth/bigtable.admin'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/bigtable.admin.cluster'],
          Oauth2c: ['https://www.googleapis.com/auth/bigtable.admin.cluster'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/bigtable.admin.instance'],
          Oauth2c: ['https://www.googleapis.com/auth/bigtable.admin.instance'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-bigtable.admin'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-bigtable.admin'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-bigtable.admin.cluster'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-bigtable.admin.cluster'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v2/:parent/tables', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.bigtableadminProjectsInstancesTablesListParams,
    query: V2Model.bigtableadminProjectsInstancesTablesListQuery,
    response: { 200: 'ListTablesResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists all tables served from a specified instance.',
      operationId: 'bigtableadmin.projects.instances.tables.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/bigtable.admin'],
          Oauth2c: ['https://www.googleapis.com/auth/bigtable.admin'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/bigtable.admin.table'],
          Oauth2c: ['https://www.googleapis.com/auth/bigtable.admin.table'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-bigtable.admin'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-bigtable.admin'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-bigtable.admin.table'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-bigtable.admin.table'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
        },
      ],
    },
  })
  .post('/v2/:parent/tables', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.bigtableadminProjectsInstancesTablesCreateParams,
    query: V2Model.bigtableadminProjectsInstancesTablesCreateQuery,
    body: 'CreateTableRequest',
    response: { 200: 'Table' },
    detail: {
      tags: ['projects'],
      description:
        'Creates a new table in the specified instance. The table can be created with a full set of initial column families, specified in the request.',
      operationId: 'bigtableadmin.projects.instances.tables.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/bigtable.admin'],
          Oauth2c: ['https://www.googleapis.com/auth/bigtable.admin'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/bigtable.admin.table'],
          Oauth2c: ['https://www.googleapis.com/auth/bigtable.admin.table'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-bigtable.admin'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-bigtable.admin'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-bigtable.admin.table'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-bigtable.admin.table'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v2/:parent/tables:restore', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.bigtableadminProjectsInstancesTablesRestoreParams,
    query: V2Model.bigtableadminProjectsInstancesTablesRestoreQuery,
    body: 'RestoreTableRequest',
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description:
        'Create a new table by restoring from a completed backup. The returned table long-running operation can be used to track the progress of the operation, and to cancel it. The metadata field type is RestoreTableMetadata. The response type is Table, if successful.',
      operationId: 'bigtableadmin.projects.instances.tables.restore',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/bigtable.admin'],
          Oauth2c: ['https://www.googleapis.com/auth/bigtable.admin'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/bigtable.admin.table'],
          Oauth2c: ['https://www.googleapis.com/auth/bigtable.admin.table'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-bigtable.admin'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-bigtable.admin'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-bigtable.admin.table'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-bigtable.admin.table'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
