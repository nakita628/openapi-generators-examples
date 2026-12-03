import { Elysia } from 'elysia'
import {
  CreateDataConnectorRequestSchema,
  DataConnectorSchema,
  DataConnectorDetailSchema,
  DataConnectorExecutionResultSchema,
  DataConnectorExecutionResultListSchema,
  DataConnectorListSchema,
  DataConnectorVersionSchema,
  DataConnectorVersionListSchema,
  DeletedDataConnectorObjectSchema,
  ErrorSchema,
  UpdateDataConnectorRequestSchema,
  UpdateDataConnectorVersionRequestSchema,
} from '../../components/schemas'
import { DataConnectorsModel } from './model'

export const dataConnectors = new Elysia()
  .model({
    CreateDataConnectorRequest: CreateDataConnectorRequestSchema,
    DataConnector: DataConnectorSchema,
    DataConnectorDetail: DataConnectorDetailSchema,
    DataConnectorExecutionResult: DataConnectorExecutionResultSchema,
    DataConnectorExecutionResultList: DataConnectorExecutionResultListSchema,
    DataConnectorList: DataConnectorListSchema,
    DataConnectorVersion: DataConnectorVersionSchema,
    DataConnectorVersionList: DataConnectorVersionListSchema,
    DeletedDataConnectorObject: DeletedDataConnectorObjectSchema,
    Error: ErrorSchema,
    UpdateDataConnectorRequest: UpdateDataConnectorRequestSchema,
    UpdateDataConnectorVersionRequest: UpdateDataConnectorVersionRequestSchema,
  })
  .get('/data_connectors', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: DataConnectorsModel.listDataConnectorsQuery,
    headers: DataConnectorsModel.listDataConnectorsHeaders,
    response: { 200: 'DataConnectorList', 400: 'Error', 401: 'Error' },
    detail: {
      tags: ['Data Connectors'],
      summary: 'List all data connectors',
      description:
        'Returns a paginated list of all data connectors for the workspace, ordered by most recently updated first. Data connectors allow workflows and AI agents to make HTTP requests to external APIs.\n\nOAuth tokens must have the `read_workflow_connector_execution_result` or `read_write_data_connectors` scope.\n',
      operationId: 'listDataConnectors',
    },
  })
  .post('/data_connectors', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: DataConnectorsModel.createDataConnectorHeaders,
    body: 'CreateDataConnectorRequest',
    response: { 201: 'DataConnectorDetail', 400: 'Error', 401: 'Error', 422: 'Error' },
    detail: {
      tags: ['Data Connectors'],
      summary: 'Create a data connector',
      description:
        'Create a new data connector. The connector is created in `draft` state. Configure its URL, headers, data inputs, and other settings, then set it to `live` when ready.\n\nOAuth tokens must have the `read_write_data_connectors` scope.\n',
      operationId: 'createDataConnector',
    },
  })
  .get('/data_connectors/:data_connector_id', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: DataConnectorsModel.RetrieveDataConnectorParams,
    query: DataConnectorsModel.RetrieveDataConnectorQuery,
    headers: DataConnectorsModel.RetrieveDataConnectorHeaders,
    response: { 200: 'DataConnectorDetail', 400: 'Error', 401: 'Error', 404: 'Error' },
    detail: {
      tags: ['Data Connectors'],
      summary: 'Retrieve a data connector',
      description:
        'You can retrieve the full detail of a single data connector by its ID.\n\nThe response includes configuration, data inputs, response fields, and object mappings.\n\nOAuth tokens must have the `read_workflow_connector_execution_result` or `read_write_data_connectors` scope.\n',
      operationId: 'RetrieveDataConnector',
    },
  })
  .delete('/data_connectors/:data_connector_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: DataConnectorsModel.deleteDataConnectorParams,
    headers: DataConnectorsModel.deleteDataConnectorHeaders,
    response: { 200: 'DeletedDataConnectorObject', 401: 'Error', 404: 'Error', 409: 'Error' },
    detail: {
      tags: ['Data Connectors'],
      summary: 'Delete a data connector',
      description:
        'Delete an existing data connector. The connector must be in `draft` state and must not be in use by any workflows or AI agents.\n\nOAuth tokens must have the `read_write_data_connectors` scope.\n',
      operationId: 'deleteDataConnector',
    },
  })
  .patch('/data_connectors/:data_connector_id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: DataConnectorsModel.updateDataConnectorParams,
    headers: DataConnectorsModel.updateDataConnectorHeaders,
    body: 'UpdateDataConnectorRequest',
    response: {
      200: 'DataConnectorDetail',
      400: 'Error',
      401: 'Error',
      404: 'Error',
      409: 'Error',
      422: 'Error',
    },
    detail: {
      tags: ['Data Connectors'],
      summary: 'Update a data connector',
      description:
        "Update an existing data connector. Only provided fields are changed. Set `state` to `live` or `draft` to change the connector's state.\n\nOAuth tokens must have the `read_write_data_connectors` scope.\n",
      operationId: 'updateDataConnector',
    },
  })
  .get(
    '/data_connectors/:data_connector_id/execution_results',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: DataConnectorsModel.listDataConnectorExecutionResultsParams,
      query: DataConnectorsModel.listDataConnectorExecutionResultsQuery,
      headers: DataConnectorsModel.listDataConnectorExecutionResultsHeaders,
      response: {
        200: 'DataConnectorExecutionResultList',
        400: 'Error',
        401: 'Error',
        404: 'Error',
      },
      detail: {
        tags: ['Data Connectors'],
        summary: 'List execution results for a data connector',
        description:
          'Retrieve paginated execution logs for a specific data connector.\nResults from the last hour are returned by default. Use `start_ts` and `end_ts` to customize the time range.\n\nRequest/response bodies are excluded by default. Use `include_bodies=true` to include them. Apps owned by another workspace never receive them.\n\nOAuth tokens must have the `read_workflow_connector_execution_result` or `read_write_data_connectors` scope.\n',
        operationId: 'listDataConnectorExecutionResults',
      },
    },
  )
  .get('/data_connectors/:data_connector_id/execution_results/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: DataConnectorsModel.showDataConnectorExecutionResultParams,
    headers: DataConnectorsModel.showDataConnectorExecutionResultHeaders,
    response: { 200: 'DataConnectorExecutionResult', 401: 'Error', 404: 'Error' },
    detail: {
      tags: ['Data Connectors'],
      summary: 'Retrieve an execution result',
      description:
        'Retrieve details for a specific data connector execution result.\nIncludes the sanitised request URL, and the request/response bodies when they are available. Bodies are omitted when the request comes from a third-party app (an app owned by another workspace).\n\nOAuth tokens must have the `read_workflow_connector_execution_result` or `read_write_data_connectors` scope.\n',
      operationId: 'showDataConnectorExecutionResult',
    },
  })
  .get('/data_connectors/:data_connector_id/versions', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: DataConnectorsModel.listDataConnectorVersionsParams,
    query: DataConnectorsModel.listDataConnectorVersionsQuery,
    headers: DataConnectorsModel.listDataConnectorVersionsHeaders,
    response: { 200: 'DataConnectorVersionList', 400: 'Error', 401: 'Error', 404: 'Error' },
    detail: {
      tags: ['Data Connectors'],
      summary: 'List versions of a data connector',
      description:
        "Retrieve the version history of a data connector, newest first. Each entry is a point-in-time snapshot of the connector's configuration, with the status it has today and an optional note.\n\nResults are paginated. `pages.next` is omitted on the last page. A data connector that has never been published returns an empty `data` list.\n\nRequires the `read_data_connector_versions` or `read_write_data_connector_versions` OAuth scope.\n",
      operationId: 'listDataConnectorVersions',
    },
  })
  .get('/data_connectors/:data_connector_id/versions/:version_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: DataConnectorsModel.retrieveDataConnectorVersionParams,
    headers: DataConnectorsModel.retrieveDataConnectorVersionHeaders,
    response: { 200: 'DataConnectorVersion', 401: 'Error', 404: 'Error' },
    detail: {
      tags: ['Data Connectors'],
      summary: 'Retrieve a version of a data connector',
      description:
        'Retrieve a single version of a data connector, including the connector configuration as it was at that version.\n\nRequires the `read_data_connector_versions` or `read_write_data_connector_versions` OAuth scope.\n',
      operationId: 'retrieveDataConnectorVersion',
    },
  })
  .patch(
    '/data_connectors/:data_connector_id/versions/:version_id',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: DataConnectorsModel.updateDataConnectorVersionParams,
      headers: DataConnectorsModel.updateDataConnectorVersionHeaders,
      body: 'UpdateDataConnectorVersionRequest',
      response: { 200: 'DataConnectorVersion', 400: 'Error', 401: 'Error', 404: 'Error' },
      detail: {
        tags: ['Data Connectors'],
        summary: 'Update the note on a data connector version',
        description:
          'Update the note on a data connector version. The note is the only field that can be changed. This does not publish the version or roll the connector back to it.\n\nSend an empty string to clear the note.\n\nRequires the `read_write_data_connector_versions` OAuth scope.\n',
        operationId: 'updateDataConnectorVersion',
      },
    },
  )
