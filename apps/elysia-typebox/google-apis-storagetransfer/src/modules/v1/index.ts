import { Elysia } from 'elysia'
import {
  AgentPoolSchema,
  AwsAccessKeySchema,
  AwsS3CompatibleDataSchema,
  AwsS3DataSchema,
  AzureBlobStorageDataSchema,
  AzureCredentialsSchema,
  BandwidthLimitSchema,
  DateSchema,
  EmptySchema,
  EventStreamSchema,
  GcsDataSchema,
  GoogleServiceAccountSchema,
  HttpDataSchema,
  ListAgentPoolsResponseSchema,
  ListOperationsResponseSchema,
  ListTransferJobsResponseSchema,
  LoggingConfigSchema,
  MetadataOptionsSchema,
  NotificationConfigSchema,
  ObjectConditionsSchema,
  OperationSchema,
  PosixFilesystemSchema,
  S3CompatibleMetadataSchema,
  ScheduleSchema,
  StatusSchema,
  TimeOfDaySchema,
  TransferJobSchema,
  TransferManifestSchema,
  TransferOptionsSchema,
  TransferSpecSchema,
  UpdateTransferJobRequestSchema,
} from '../../components/schemas'
import { V1Model } from './model'

export const v1 = new Elysia()
  .model({
    AgentPool: AgentPoolSchema,
    AwsAccessKey: AwsAccessKeySchema,
    AwsS3CompatibleData: AwsS3CompatibleDataSchema,
    AwsS3Data: AwsS3DataSchema,
    AzureBlobStorageData: AzureBlobStorageDataSchema,
    AzureCredentials: AzureCredentialsSchema,
    BandwidthLimit: BandwidthLimitSchema,
    Date: DateSchema,
    Empty: EmptySchema,
    EventStream: EventStreamSchema,
    GcsData: GcsDataSchema,
    GoogleServiceAccount: GoogleServiceAccountSchema,
    HttpData: HttpDataSchema,
    ListAgentPoolsResponse: ListAgentPoolsResponseSchema,
    ListOperationsResponse: ListOperationsResponseSchema,
    ListTransferJobsResponse: ListTransferJobsResponseSchema,
    LoggingConfig: LoggingConfigSchema,
    MetadataOptions: MetadataOptionsSchema,
    NotificationConfig: NotificationConfigSchema,
    ObjectConditions: ObjectConditionsSchema,
    Operation: OperationSchema,
    PosixFilesystem: PosixFilesystemSchema,
    S3CompatibleMetadata: S3CompatibleMetadataSchema,
    Schedule: ScheduleSchema,
    Status: StatusSchema,
    TimeOfDay: TimeOfDaySchema,
    TransferJob: TransferJobSchema,
    TransferManifest: TransferManifestSchema,
    TransferOptions: TransferOptionsSchema,
    TransferSpec: TransferSpecSchema,
    UpdateTransferJobRequest: UpdateTransferJobRequestSchema,
  })
  .get('/v1/googleServiceAccounts/:projectId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.storagetransferGoogleServiceAccountsGetParams,
    query: V1Model.storagetransferGoogleServiceAccountsGetQuery,
    response: { 200: 'GoogleServiceAccount' },
    detail: {
      tags: ['googleServiceAccounts'],
      description:
        'Returns the Google service account that is used by Storage Transfer Service to access buckets in the project where transfers run or in other projects. Each Google service account is associated with one Google Cloud project. Users should add this service account to the Google Cloud Storage bucket ACLs to grant access to Storage Transfer Service. This service account is created and owned by Storage Transfer Service and can only be used by Storage Transfer Service.',
      operationId: 'storagetransfer.googleServiceAccounts.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/projects/:projectId/agentPools', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.storagetransferProjectsAgentPoolsListParams,
    query: V1Model.storagetransferProjectsAgentPoolsListQuery,
    response: { 200: 'ListAgentPoolsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists agent pools.',
      operationId: 'storagetransfer.projects.agentPools.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1/projects/:projectId/agentPools', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.storagetransferProjectsAgentPoolsCreateParams,
    query: V1Model.storagetransferProjectsAgentPoolsCreateQuery,
    body: 'AgentPool',
    response: { 200: 'AgentPool' },
    detail: {
      tags: ['projects'],
      description: 'Creates an agent pool resource.',
      operationId: 'storagetransfer.projects.agentPools.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/transferJobs', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.storagetransferTransferJobsListQuery,
    response: { 200: 'ListTransferJobsResponse' },
    detail: {
      tags: ['transferJobs'],
      description: 'Lists transfer jobs.',
      operationId: 'storagetransfer.transferJobs.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1/transferJobs', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.storagetransferTransferJobsCreateQuery,
    body: 'TransferJob',
    response: { 200: 'TransferJob' },
    detail: {
      tags: ['transferJobs'],
      description: 'Creates a transfer job that runs periodically.',
      operationId: 'storagetransfer.transferJobs.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:jobName', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.storagetransferTransferJobsGetParams,
    query: V1Model.storagetransferTransferJobsGetQuery,
    response: { 200: 'TransferJob' },
    detail: {
      tags: ['transferJobs'],
      description: 'Gets a transfer job.',
      operationId: 'storagetransfer.transferJobs.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .delete('/v1/:jobName', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.storagetransferTransferJobsDeleteParams,
    query: V1Model.storagetransferTransferJobsDeleteQuery,
    response: { 200: 'Empty' },
    detail: {
      tags: ['transferJobs'],
      description: 'Deletes a transfer job. Deleting a transfer job sets its status to DELETED.',
      operationId: 'storagetransfer.transferJobs.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .patch('/v1/:jobName', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.storagetransferTransferJobsPatchParams,
    query: V1Model.storagetransferTransferJobsPatchQuery,
    body: 'UpdateTransferJobRequest',
    response: { 200: 'TransferJob' },
    detail: {
      tags: ['transferJobs'],
      description:
        "Updates a transfer job. Updating a job's transfer spec does not affect transfer operations that are running already. **Note:** The job's status field can be modified using this RPC (for example, to set a job's status to DELETED, DISABLED, or ENABLED).",
      operationId: 'storagetransfer.transferJobs.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:jobName', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.storagetransferTransferOperationsListParams,
    query: V1Model.storagetransferTransferOperationsListQuery,
    response: { 200: 'ListOperationsResponse' },
    detail: {
      tags: ['transferOperations'],
      description:
        'Lists transfer operations. Operations are ordered by their creation time in reverse chronological order.',
      operationId: 'storagetransfer.transferOperations.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .delete('/v1/:jobName', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.storagetransferProjectsAgentPoolsDeleteParams,
    query: V1Model.storagetransferProjectsAgentPoolsDeleteQuery,
    response: { 200: 'Empty' },
    detail: {
      tags: ['projects'],
      description: 'Deletes an agent pool.',
      operationId: 'storagetransfer.projects.agentPools.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .patch('/v1/:jobName', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.storagetransferProjectsAgentPoolsPatchParams,
    query: V1Model.storagetransferProjectsAgentPoolsPatchQuery,
    body: 'AgentPool',
    response: { 200: 'AgentPool' },
    detail: {
      tags: ['projects'],
      description: 'Updates an existing agent pool resource.',
      operationId: 'storagetransfer.projects.agentPools.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
