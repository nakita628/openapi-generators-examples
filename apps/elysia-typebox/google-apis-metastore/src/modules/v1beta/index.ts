import { Elysia } from 'elysia'
import {
  AuxiliaryVersionConfigSchema,
  BackendMetastoreSchema,
  BackupSchema,
  ConsumerSchema,
  DataCatalogConfigSchema,
  DatabaseDumpSchema,
  DataplexConfigSchema,
  EncryptionConfigSchema,
  FederationSchema,
  HiveMetastoreConfigSchema,
  KerberosConfigSchema,
  LakeSchema,
  ListBackupsResponseSchema,
  ListFederationsResponseSchema,
  ListLocationsResponseSchema,
  ListMetadataImportsResponseSchema,
  ListOperationsResponseSchema,
  ListServicesResponseSchema,
  LocationSchema,
  MaintenanceWindowSchema,
  MetadataExportSchema,
  MetadataImportSchema,
  MetadataIntegrationSchema,
  MetadataManagementActivitySchema,
  NetworkConfigSchema,
  OperationSchema,
  RestoreSchema,
  ScalingConfigSchema,
  SecretSchema,
  ServiceSchema,
  StatusSchema,
  TelemetryConfigSchema,
} from '../../components/schemas'
import { V1betaModel } from './model'

export const v1beta = new Elysia()
  .model({
    AuxiliaryVersionConfig: AuxiliaryVersionConfigSchema,
    BackendMetastore: BackendMetastoreSchema,
    Backup: BackupSchema,
    Consumer: ConsumerSchema,
    DataCatalogConfig: DataCatalogConfigSchema,
    DatabaseDump: DatabaseDumpSchema,
    DataplexConfig: DataplexConfigSchema,
    EncryptionConfig: EncryptionConfigSchema,
    Federation: FederationSchema,
    HiveMetastoreConfig: HiveMetastoreConfigSchema,
    KerberosConfig: KerberosConfigSchema,
    Lake: LakeSchema,
    ListBackupsResponse: ListBackupsResponseSchema,
    ListFederationsResponse: ListFederationsResponseSchema,
    ListLocationsResponse: ListLocationsResponseSchema,
    ListMetadataImportsResponse: ListMetadataImportsResponseSchema,
    ListOperationsResponse: ListOperationsResponseSchema,
    ListServicesResponse: ListServicesResponseSchema,
    Location: LocationSchema,
    MaintenanceWindow: MaintenanceWindowSchema,
    MetadataExport: MetadataExportSchema,
    MetadataImport: MetadataImportSchema,
    MetadataIntegration: MetadataIntegrationSchema,
    MetadataManagementActivity: MetadataManagementActivitySchema,
    NetworkConfig: NetworkConfigSchema,
    Operation: OperationSchema,
    Restore: RestoreSchema,
    ScalingConfig: ScalingConfigSchema,
    Secret: SecretSchema,
    Service: ServiceSchema,
    Status: StatusSchema,
    TelemetryConfig: TelemetryConfigSchema,
  })
  .get('/v1beta/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1betaModel.metastoreProjectsLocationsServicesMetadataImportsGetParams,
    query: V1betaModel.metastoreProjectsLocationsServicesMetadataImportsGetQuery,
    response: { 200: 'MetadataImport' },
    detail: {
      tags: ['projects'],
      description: 'Gets details of a single import.',
      operationId: 'metastore.projects.locations.services.metadataImports.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .delete('/v1beta/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1betaModel.metastoreProjectsLocationsServicesBackupsDeleteParams,
    query: V1betaModel.metastoreProjectsLocationsServicesBackupsDeleteQuery,
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description: 'Deletes a single backup.',
      operationId: 'metastore.projects.locations.services.backups.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .patch('/v1beta/:parent', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1betaModel.metastoreProjectsLocationsServicesMetadataImportsPatchParams,
    query: V1betaModel.metastoreProjectsLocationsServicesMetadataImportsPatchQuery,
    body: 'MetadataImport',
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description:
        'Updates a single import. Only the description field of MetadataImport is supported to be updated.',
      operationId: 'metastore.projects.locations.services.metadataImports.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta/:parent/locations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1betaModel.metastoreProjectsLocationsListParams,
    query: V1betaModel.metastoreProjectsLocationsListQuery,
    response: { 200: 'ListLocationsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists information about the supported locations for this service.',
      operationId: 'metastore.projects.locations.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta/:parent/operations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1betaModel.metastoreProjectsLocationsOperationsListParams,
    query: V1betaModel.metastoreProjectsLocationsOperationsListQuery,
    response: { 200: 'ListOperationsResponse' },
    detail: {
      tags: ['projects'],
      description:
        "Lists operations that match the specified filter in the request. If the server doesn't support this method, it returns UNIMPLEMENTED.",
      operationId: 'metastore.projects.locations.operations.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta/:parent/backups', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1betaModel.metastoreProjectsLocationsServicesBackupsListParams,
    query: V1betaModel.metastoreProjectsLocationsServicesBackupsListQuery,
    response: { 200: 'ListBackupsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists backups in a service.',
      operationId: 'metastore.projects.locations.services.backups.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1beta/:parent/backups', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1betaModel.metastoreProjectsLocationsServicesBackupsCreateParams,
    query: V1betaModel.metastoreProjectsLocationsServicesBackupsCreateQuery,
    body: 'Backup',
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description: 'Creates a new backup in a given project and location.',
      operationId: 'metastore.projects.locations.services.backups.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta/:parent/federations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1betaModel.metastoreProjectsLocationsFederationsListParams,
    query: V1betaModel.metastoreProjectsLocationsFederationsListQuery,
    response: { 200: 'ListFederationsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists federations in a project and location.',
      operationId: 'metastore.projects.locations.federations.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1beta/:parent/federations', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1betaModel.metastoreProjectsLocationsFederationsCreateParams,
    query: V1betaModel.metastoreProjectsLocationsFederationsCreateQuery,
    body: 'Federation',
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description: 'Creates a metastore federation in a project and location.',
      operationId: 'metastore.projects.locations.federations.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta/:parent/metadataImports', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1betaModel.metastoreProjectsLocationsServicesMetadataImportsListParams,
    query: V1betaModel.metastoreProjectsLocationsServicesMetadataImportsListQuery,
    response: { 200: 'ListMetadataImportsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists imports in a service.',
      operationId: 'metastore.projects.locations.services.metadataImports.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1beta/:parent/metadataImports', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1betaModel.metastoreProjectsLocationsServicesMetadataImportsCreateParams,
    query: V1betaModel.metastoreProjectsLocationsServicesMetadataImportsCreateQuery,
    body: 'MetadataImport',
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description: 'Creates a new MetadataImport in a given project and location.',
      operationId: 'metastore.projects.locations.services.metadataImports.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta/:parent/services', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1betaModel.metastoreProjectsLocationsServicesListParams,
    query: V1betaModel.metastoreProjectsLocationsServicesListQuery,
    response: { 200: 'ListServicesResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists services in a project and location.',
      operationId: 'metastore.projects.locations.services.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1beta/:parent/services', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1betaModel.metastoreProjectsLocationsServicesCreateParams,
    query: V1betaModel.metastoreProjectsLocationsServicesCreateQuery,
    body: 'Service',
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description: 'Creates a metastore service in a project and location.',
      operationId: 'metastore.projects.locations.services.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
