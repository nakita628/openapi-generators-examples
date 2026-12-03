import { Elysia } from 'elysia'
import {
  DataSourceSchema,
  DataSourceParameterSchema,
  EmailPreferencesSchema,
  EmptySchema,
  ListDataSourcesResponseSchema,
  ListLocationsResponseSchema,
  ListTransferConfigsResponseSchema,
  ListTransferLogsResponseSchema,
  ListTransferRunsResponseSchema,
  LocationSchema,
  ScheduleOptionsSchema,
  StatusSchema,
  TransferConfigSchema,
  TransferMessageSchema,
  TransferRunSchema,
  UserInfoSchema,
} from '../../components/schemas'
import { V1Model } from './model'

export const v1 = new Elysia()
  .model({
    DataSource: DataSourceSchema,
    DataSourceParameter: DataSourceParameterSchema,
    EmailPreferences: EmailPreferencesSchema,
    Empty: EmptySchema,
    ListDataSourcesResponse: ListDataSourcesResponseSchema,
    ListLocationsResponse: ListLocationsResponseSchema,
    ListTransferConfigsResponse: ListTransferConfigsResponseSchema,
    ListTransferLogsResponse: ListTransferLogsResponseSchema,
    ListTransferRunsResponse: ListTransferRunsResponseSchema,
    Location: LocationSchema,
    ScheduleOptions: ScheduleOptionsSchema,
    Status: StatusSchema,
    TransferConfig: TransferConfigSchema,
    TransferMessage: TransferMessageSchema,
    TransferRun: TransferRunSchema,
    UserInfo: UserInfoSchema,
  })
  .get('/v1/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.bigquerydatatransferProjectsTransferConfigsRunsGetParams,
    query: V1Model.bigquerydatatransferProjectsTransferConfigsRunsGetQuery,
    response: { 200: 'TransferRun' },
    detail: {
      tags: ['projects'],
      description: 'Returns information about the particular transfer run.',
      operationId: 'bigquerydatatransfer.projects.transferConfigs.runs.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/bigquery'],
          Oauth2c: ['https://www.googleapis.com/auth/bigquery'],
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
  .delete('/v1/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.bigquerydatatransferProjectsTransferConfigsRunsDeleteParams,
    query: V1Model.bigquerydatatransferProjectsTransferConfigsRunsDeleteQuery,
    response: { 200: 'Empty' },
    detail: {
      tags: ['projects'],
      description: 'Deletes the specified transfer run.',
      operationId: 'bigquerydatatransfer.projects.transferConfigs.runs.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/bigquery'],
          Oauth2c: ['https://www.googleapis.com/auth/bigquery'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .patch('/v1/:parent', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.bigquerydatatransferProjectsTransferConfigsPatchParams,
    query: V1Model.bigquerydatatransferProjectsTransferConfigsPatchQuery,
    body: 'TransferConfig',
    response: { 200: 'TransferConfig' },
    detail: {
      tags: ['projects'],
      description:
        'Updates a data transfer configuration. All fields must be set, even if they are not updated.',
      operationId: 'bigquerydatatransfer.projects.transferConfigs.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:parent/locations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.bigquerydatatransferProjectsLocationsListParams,
    query: V1Model.bigquerydatatransferProjectsLocationsListQuery,
    response: { 200: 'ListLocationsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists information about the supported locations for this service.',
      operationId: 'bigquerydatatransfer.projects.locations.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/bigquery'],
          Oauth2c: ['https://www.googleapis.com/auth/bigquery'],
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
  .get('/v1/:parent/dataSources', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.bigquerydatatransferProjectsLocationsDataSourcesListParams,
    query: V1Model.bigquerydatatransferProjectsLocationsDataSourcesListQuery,
    response: { 200: 'ListDataSourcesResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists supported data sources and returns their settings.',
      operationId: 'bigquerydatatransfer.projects.locations.dataSources.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/bigquery'],
          Oauth2c: ['https://www.googleapis.com/auth/bigquery'],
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
  .get('/v1/:parent/runs', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.bigquerydatatransferProjectsTransferConfigsRunsListParams,
    query: V1Model.bigquerydatatransferProjectsTransferConfigsRunsListQuery,
    response: { 200: 'ListTransferRunsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Returns information about running and completed transfer runs.',
      operationId: 'bigquerydatatransfer.projects.transferConfigs.runs.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/bigquery'],
          Oauth2c: ['https://www.googleapis.com/auth/bigquery'],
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
  .get('/v1/:parent/transferConfigs', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.bigquerydatatransferProjectsTransferConfigsListParams,
    query: V1Model.bigquerydatatransferProjectsTransferConfigsListQuery,
    response: { 200: 'ListTransferConfigsResponse' },
    detail: {
      tags: ['projects'],
      description:
        'Returns information about all transfer configs owned by a project in the specified location.',
      operationId: 'bigquerydatatransfer.projects.transferConfigs.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/bigquery'],
          Oauth2c: ['https://www.googleapis.com/auth/bigquery'],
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
  .post('/v1/:parent/transferConfigs', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.bigquerydatatransferProjectsTransferConfigsCreateParams,
    query: V1Model.bigquerydatatransferProjectsTransferConfigsCreateQuery,
    body: 'TransferConfig',
    response: { 200: 'TransferConfig' },
    detail: {
      tags: ['projects'],
      description: 'Creates a new data transfer configuration.',
      operationId: 'bigquerydatatransfer.projects.transferConfigs.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:parent/transferLogs', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.bigquerydatatransferProjectsTransferConfigsRunsTransferLogsListParams,
    query: V1Model.bigquerydatatransferProjectsTransferConfigsRunsTransferLogsListQuery,
    response: { 200: 'ListTransferLogsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Returns log messages for the transfer run.',
      operationId: 'bigquerydatatransfer.projects.transferConfigs.runs.transferLogs.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/bigquery'],
          Oauth2c: ['https://www.googleapis.com/auth/bigquery'],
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
