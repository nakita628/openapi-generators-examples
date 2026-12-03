import { Elysia } from 'elysia'
import {
  BackupSchema,
  BackupConfigSchema,
  BackupPlanSchema,
  ClusterMetadataSchema,
  ClusterResourceRestoreScopeSchema,
  EmptySchema,
  EncryptionKeySchema,
  GoogleLongrunningListOperationsResponseSchema,
  GoogleLongrunningOperationSchema,
  GoogleRpcStatusSchema,
  GroupKindSchema,
  ListBackupPlansResponseSchema,
  ListBackupsResponseSchema,
  ListLocationsResponseSchema,
  ListRestorePlansResponseSchema,
  ListRestoresResponseSchema,
  ListVolumeBackupsResponseSchema,
  ListVolumeRestoresResponseSchema,
  LocationSchema,
  NamespacedNameSchema,
  NamespacedNamesSchema,
  NamespacesSchema,
  RestoreSchema,
  RestoreConfigSchema,
  RestorePlanSchema,
  RetentionPolicySchema,
  ScheduleSchema,
  SubstitutionRuleSchema,
  VolumeBackupSchema,
  VolumeRestoreSchema,
} from '../../components/schemas'
import { V1Model } from './model'

export const v1 = new Elysia()
  .model({
    Backup: BackupSchema,
    BackupConfig: BackupConfigSchema,
    BackupPlan: BackupPlanSchema,
    ClusterMetadata: ClusterMetadataSchema,
    ClusterResourceRestoreScope: ClusterResourceRestoreScopeSchema,
    Empty: EmptySchema,
    EncryptionKey: EncryptionKeySchema,
    GoogleLongrunningListOperationsResponse: GoogleLongrunningListOperationsResponseSchema,
    GoogleLongrunningOperation: GoogleLongrunningOperationSchema,
    GoogleRpcStatus: GoogleRpcStatusSchema,
    GroupKind: GroupKindSchema,
    ListBackupPlansResponse: ListBackupPlansResponseSchema,
    ListBackupsResponse: ListBackupsResponseSchema,
    ListLocationsResponse: ListLocationsResponseSchema,
    ListRestorePlansResponse: ListRestorePlansResponseSchema,
    ListRestoresResponse: ListRestoresResponseSchema,
    ListVolumeBackupsResponse: ListVolumeBackupsResponseSchema,
    ListVolumeRestoresResponse: ListVolumeRestoresResponseSchema,
    Location: LocationSchema,
    NamespacedName: NamespacedNameSchema,
    NamespacedNames: NamespacedNamesSchema,
    Namespaces: NamespacesSchema,
    Restore: RestoreSchema,
    RestoreConfig: RestoreConfigSchema,
    RestorePlan: RestorePlanSchema,
    RetentionPolicy: RetentionPolicySchema,
    Schedule: ScheduleSchema,
    SubstitutionRule: SubstitutionRuleSchema,
    VolumeBackup: VolumeBackupSchema,
    VolumeRestore: VolumeRestoreSchema,
  })
  .get('/v1/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.gkebackupProjectsLocationsRestorePlansRestoresVolumeRestoresGetParams,
    query: V1Model.gkebackupProjectsLocationsRestorePlansRestoresVolumeRestoresGetQuery,
    response: { 200: 'VolumeRestore' },
    detail: {
      tags: ['projects'],
      description: 'Retrieve the details of a single VolumeRestore.',
      operationId: 'gkebackup.projects.locations.restorePlans.restores.volumeRestores.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .delete('/v1/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.gkebackupProjectsLocationsRestorePlansRestoresDeleteParams,
    query: V1Model.gkebackupProjectsLocationsRestorePlansRestoresDeleteQuery,
    response: { 200: 'GoogleLongrunningOperation' },
    detail: {
      tags: ['projects'],
      description: 'Deletes an existing Restore.',
      operationId: 'gkebackup.projects.locations.restorePlans.restores.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .patch('/v1/:parent', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.gkebackupProjectsLocationsRestorePlansRestoresPatchParams,
    query: V1Model.gkebackupProjectsLocationsRestorePlansRestoresPatchQuery,
    body: 'Restore',
    response: { 200: 'GoogleLongrunningOperation' },
    detail: {
      tags: ['projects'],
      description: 'Update a Restore.',
      operationId: 'gkebackup.projects.locations.restorePlans.restores.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:parent/locations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.gkebackupProjectsLocationsListParams,
    query: V1Model.gkebackupProjectsLocationsListQuery,
    response: { 200: 'ListLocationsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists information about the supported locations for this service.',
      operationId: 'gkebackup.projects.locations.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:parent/operations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.gkebackupProjectsLocationsOperationsListParams,
    query: V1Model.gkebackupProjectsLocationsOperationsListQuery,
    response: { 200: 'GoogleLongrunningListOperationsResponse' },
    detail: {
      tags: ['projects'],
      description:
        "Lists operations that match the specified filter in the request. If the server doesn't support this method, it returns `UNIMPLEMENTED`.",
      operationId: 'gkebackup.projects.locations.operations.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .delete('/v1/:parent/operations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.gkebackupProjectsLocationsDeleteOperationsParams,
    query: V1Model.gkebackupProjectsLocationsDeleteOperationsQuery,
    response: { 200: 'Empty' },
    detail: {
      tags: ['projects'],
      description:
        "Deletes a long-running operation. This method indicates that the client is no longer interested in the operation result. It does not cancel the operation. If the server doesn't support this method, it returns `google.rpc.Code.UNIMPLEMENTED`.",
      operationId: 'gkebackup.projects.locations.deleteOperations',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:parent/backupPlans', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.gkebackupProjectsLocationsBackupPlansListParams,
    query: V1Model.gkebackupProjectsLocationsBackupPlansListQuery,
    response: { 200: 'ListBackupPlansResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists BackupPlans in a given location.',
      operationId: 'gkebackup.projects.locations.backupPlans.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1/:parent/backupPlans', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.gkebackupProjectsLocationsBackupPlansCreateParams,
    query: V1Model.gkebackupProjectsLocationsBackupPlansCreateQuery,
    body: 'BackupPlan',
    response: { 200: 'GoogleLongrunningOperation' },
    detail: {
      tags: ['projects'],
      description: 'Creates a new BackupPlan in a given location.',
      operationId: 'gkebackup.projects.locations.backupPlans.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:parent/backups', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.gkebackupProjectsLocationsBackupPlansBackupsListParams,
    query: V1Model.gkebackupProjectsLocationsBackupPlansBackupsListQuery,
    response: { 200: 'ListBackupsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists the Backups for a given BackupPlan.',
      operationId: 'gkebackup.projects.locations.backupPlans.backups.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1/:parent/backups', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.gkebackupProjectsLocationsBackupPlansBackupsCreateParams,
    query: V1Model.gkebackupProjectsLocationsBackupPlansBackupsCreateQuery,
    body: 'Backup',
    response: { 200: 'GoogleLongrunningOperation' },
    detail: {
      tags: ['projects'],
      description: 'Creates a Backup for the given BackupPlan.',
      operationId: 'gkebackup.projects.locations.backupPlans.backups.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:parent/restorePlans', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.gkebackupProjectsLocationsRestorePlansListParams,
    query: V1Model.gkebackupProjectsLocationsRestorePlansListQuery,
    response: { 200: 'ListRestorePlansResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists RestorePlans in a given location.',
      operationId: 'gkebackup.projects.locations.restorePlans.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1/:parent/restorePlans', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.gkebackupProjectsLocationsRestorePlansCreateParams,
    query: V1Model.gkebackupProjectsLocationsRestorePlansCreateQuery,
    body: 'RestorePlan',
    response: { 200: 'GoogleLongrunningOperation' },
    detail: {
      tags: ['projects'],
      description: 'Creates a new RestorePlan in a given location.',
      operationId: 'gkebackup.projects.locations.restorePlans.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:parent/restores', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.gkebackupProjectsLocationsRestorePlansRestoresListParams,
    query: V1Model.gkebackupProjectsLocationsRestorePlansRestoresListQuery,
    response: { 200: 'ListRestoresResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists the Restores for a given RestorePlan.',
      operationId: 'gkebackup.projects.locations.restorePlans.restores.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1/:parent/restores', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.gkebackupProjectsLocationsRestorePlansRestoresCreateParams,
    query: V1Model.gkebackupProjectsLocationsRestorePlansRestoresCreateQuery,
    body: 'Restore',
    response: { 200: 'GoogleLongrunningOperation' },
    detail: {
      tags: ['projects'],
      description: 'Creates a new Restore for the given RestorePlan.',
      operationId: 'gkebackup.projects.locations.restorePlans.restores.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:parent/volumeBackups', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.gkebackupProjectsLocationsBackupPlansBackupsVolumeBackupsListParams,
    query: V1Model.gkebackupProjectsLocationsBackupPlansBackupsVolumeBackupsListQuery,
    response: { 200: 'ListVolumeBackupsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists the VolumeBackups for a given Backup.',
      operationId: 'gkebackup.projects.locations.backupPlans.backups.volumeBackups.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:parent/volumeRestores', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.gkebackupProjectsLocationsRestorePlansRestoresVolumeRestoresListParams,
    query: V1Model.gkebackupProjectsLocationsRestorePlansRestoresVolumeRestoresListQuery,
    response: { 200: 'ListVolumeRestoresResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists the VolumeRestores for a given Restore.',
      operationId: 'gkebackup.projects.locations.restorePlans.restores.volumeRestores.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
