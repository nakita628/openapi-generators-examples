import { Elysia } from 'elysia'
import {
  EmptySchema,
  EvaluationSchema,
  ExecutionSchema,
  ExecutionResultSchema,
  GceInstanceFilterSchema,
  InsightSchema,
  ListEvaluationsResponseSchema,
  ListExecutionResultsResponseSchema,
  ListExecutionsResponseSchema,
  ListLocationsResponseSchema,
  ListOperationsResponseSchema,
  ListRulesResponseSchema,
  ListScannedResourcesResponseSchema,
  LocationSchema,
  OperationSchema,
  ResourceSchema,
  ResourceFilterSchema,
  ResourceStatusSchema,
  RuleSchema,
  RunEvaluationRequestSchema,
  SapDiscoverySchema,
  SapDiscoveryComponentSchema,
  SapDiscoveryMetadataSchema,
  SapDiscoveryResourceSchema,
  SapValidationSchema,
  SapValidationValidationDetailSchema,
  ScannedResourceSchema,
  StatusSchema,
  ViolationDetailsSchema,
  WriteInsightRequestSchema,
  WriteInsightResponseSchema,
} from '../../components/schemas'
import { V1Model } from './model'

export const v1 = new Elysia()
  .model({
    Empty: EmptySchema,
    Evaluation: EvaluationSchema,
    Execution: ExecutionSchema,
    ExecutionResult: ExecutionResultSchema,
    GceInstanceFilter: GceInstanceFilterSchema,
    Insight: InsightSchema,
    ListEvaluationsResponse: ListEvaluationsResponseSchema,
    ListExecutionResultsResponse: ListExecutionResultsResponseSchema,
    ListExecutionsResponse: ListExecutionsResponseSchema,
    ListLocationsResponse: ListLocationsResponseSchema,
    ListOperationsResponse: ListOperationsResponseSchema,
    ListRulesResponse: ListRulesResponseSchema,
    ListScannedResourcesResponse: ListScannedResourcesResponseSchema,
    Location: LocationSchema,
    Operation: OperationSchema,
    Resource: ResourceSchema,
    ResourceFilter: ResourceFilterSchema,
    ResourceStatus: ResourceStatusSchema,
    Rule: RuleSchema,
    RunEvaluationRequest: RunEvaluationRequestSchema,
    SapDiscovery: SapDiscoverySchema,
    SapDiscoveryComponent: SapDiscoveryComponentSchema,
    SapDiscoveryMetadata: SapDiscoveryMetadataSchema,
    SapDiscoveryResource: SapDiscoveryResourceSchema,
    SapValidation: SapValidationSchema,
    SapValidationValidationDetail: SapValidationValidationDetailSchema,
    ScannedResource: ScannedResourceSchema,
    Status: StatusSchema,
    ViolationDetails: ViolationDetailsSchema,
    WriteInsightRequest: WriteInsightRequestSchema,
    WriteInsightResponse: WriteInsightResponseSchema,
  })
  .post('/v1/:location/insights:writeInsight', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.workloadmanagerProjectsLocationsInsightsWriteInsightParams,
    query: V1Model.workloadmanagerProjectsLocationsInsightsWriteInsightQuery,
    body: 'WriteInsightRequest',
    response: { 200: 'WriteInsightResponse' },
    detail: {
      tags: ['projects'],
      description: 'Write the data insights to workload manager data warehouse.',
      operationId: 'workloadmanager.projects.locations.insights.writeInsight',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:location', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.workloadmanagerProjectsLocationsOperationsGetParams,
    query: V1Model.workloadmanagerProjectsLocationsOperationsGetQuery,
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description:
        'Gets the latest state of a long-running operation. Clients can use this method to poll the operation result at intervals as recommended by the API service.',
      operationId: 'workloadmanager.projects.locations.operations.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .delete('/v1/:location', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.workloadmanagerProjectsLocationsOperationsDeleteParams,
    query: V1Model.workloadmanagerProjectsLocationsOperationsDeleteQuery,
    response: { 200: 'Empty' },
    detail: {
      tags: ['projects'],
      description:
        "Deletes a long-running operation. This method indicates that the client is no longer interested in the operation result. It does not cancel the operation. If the server doesn't support this method, it returns `google.rpc.Code.UNIMPLEMENTED`.",
      operationId: 'workloadmanager.projects.locations.operations.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1/:location/executions:run', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.workloadmanagerProjectsLocationsEvaluationsExecutionsRunParams,
    query: V1Model.workloadmanagerProjectsLocationsEvaluationsExecutionsRunQuery,
    body: 'RunEvaluationRequest',
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description: 'Creates a new Execution in a given project and location.',
      operationId: 'workloadmanager.projects.locations.evaluations.executions.run',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:location/locations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.workloadmanagerProjectsLocationsListParams,
    query: V1Model.workloadmanagerProjectsLocationsListQuery,
    response: { 200: 'ListLocationsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists information about the supported locations for this service.',
      operationId: 'workloadmanager.projects.locations.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:location/operations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.workloadmanagerProjectsLocationsOperationsListParams,
    query: V1Model.workloadmanagerProjectsLocationsOperationsListQuery,
    response: { 200: 'ListOperationsResponse' },
    detail: {
      tags: ['projects'],
      description:
        "Lists operations that match the specified filter in the request. If the server doesn't support this method, it returns `UNIMPLEMENTED`.",
      operationId: 'workloadmanager.projects.locations.operations.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:location/evaluations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.workloadmanagerProjectsLocationsEvaluationsListParams,
    query: V1Model.workloadmanagerProjectsLocationsEvaluationsListQuery,
    response: { 200: 'ListEvaluationsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists Evaluations in a given project and location.',
      operationId: 'workloadmanager.projects.locations.evaluations.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1/:location/evaluations', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.workloadmanagerProjectsLocationsEvaluationsCreateParams,
    query: V1Model.workloadmanagerProjectsLocationsEvaluationsCreateQuery,
    body: 'Evaluation',
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description: 'Creates a new Evaluation in a given project and location.',
      operationId: 'workloadmanager.projects.locations.evaluations.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:location/executions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.workloadmanagerProjectsLocationsEvaluationsExecutionsListParams,
    query: V1Model.workloadmanagerProjectsLocationsEvaluationsExecutionsListQuery,
    response: { 200: 'ListExecutionsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists Executions in a given project and location.',
      operationId: 'workloadmanager.projects.locations.evaluations.executions.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:location/results', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.workloadmanagerProjectsLocationsEvaluationsExecutionsResultsListParams,
    query: V1Model.workloadmanagerProjectsLocationsEvaluationsExecutionsResultsListQuery,
    response: { 200: 'ListExecutionResultsResponse' },
    detail: {
      tags: ['projects'],
      description: 'List the running result of a single Execution.',
      operationId: 'workloadmanager.projects.locations.evaluations.executions.results.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:location/rules', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.workloadmanagerProjectsLocationsRulesListParams,
    query: V1Model.workloadmanagerProjectsLocationsRulesListQuery,
    response: { 200: 'ListRulesResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists rules in a given project.',
      operationId: 'workloadmanager.projects.locations.rules.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:location/scannedResources', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.workloadmanagerProjectsLocationsEvaluationsExecutionsScannedResourcesListParams,
    query: V1Model.workloadmanagerProjectsLocationsEvaluationsExecutionsScannedResourcesListQuery,
    response: { 200: 'ListScannedResourcesResponse' },
    detail: {
      tags: ['projects'],
      description: 'List all scanned resources for a single Execution.',
      operationId:
        'workloadmanager.projects.locations.evaluations.executions.scannedResources.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
