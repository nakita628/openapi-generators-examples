import { Elysia } from 'elysia'
import {
  GoogleCloudRunV2BinaryAuthorizationSchema,
  GoogleCloudRunV2CloudSqlInstanceSchema,
  GoogleCloudRunV2ConditionSchema,
  GoogleCloudRunV2ContainerSchema,
  GoogleCloudRunV2ContainerPortSchema,
  GoogleCloudRunV2EmptyDirVolumeSourceSchema,
  GoogleCloudRunV2EnvVarSchema,
  GoogleCloudRunV2EnvVarSourceSchema,
  GoogleCloudRunV2ExecutionSchema,
  GoogleCloudRunV2ExecutionReferenceSchema,
  GoogleCloudRunV2ExecutionTemplateSchema,
  GoogleCloudRunV2GCSVolumeSourceSchema,
  GoogleCloudRunV2GRPCActionSchema,
  GoogleCloudRunV2HTTPGetActionSchema,
  GoogleCloudRunV2HTTPHeaderSchema,
  GoogleCloudRunV2JobSchema,
  GoogleCloudRunV2ListExecutionsResponseSchema,
  GoogleCloudRunV2ListJobsResponseSchema,
  GoogleCloudRunV2ListRevisionsResponseSchema,
  GoogleCloudRunV2ListServicesResponseSchema,
  GoogleCloudRunV2ListTasksResponseSchema,
  GoogleCloudRunV2NFSVolumeSourceSchema,
  GoogleCloudRunV2NetworkInterfaceSchema,
  GoogleCloudRunV2ProbeSchema,
  GoogleCloudRunV2ResourceRequirementsSchema,
  GoogleCloudRunV2RevisionSchema,
  GoogleCloudRunV2RevisionScalingSchema,
  GoogleCloudRunV2RevisionScalingStatusSchema,
  GoogleCloudRunV2RevisionTemplateSchema,
  GoogleCloudRunV2SecretKeySelectorSchema,
  GoogleCloudRunV2SecretVolumeSourceSchema,
  GoogleCloudRunV2ServiceSchema,
  GoogleCloudRunV2ServiceScalingSchema,
  GoogleCloudRunV2TCPSocketActionSchema,
  GoogleCloudRunV2TaskSchema,
  GoogleCloudRunV2TaskAttemptResultSchema,
  GoogleCloudRunV2TaskTemplateSchema,
  GoogleCloudRunV2TrafficTargetSchema,
  GoogleCloudRunV2TrafficTargetStatusSchema,
  GoogleCloudRunV2VersionToPathSchema,
  GoogleCloudRunV2VolumeSchema,
  GoogleCloudRunV2VolumeMountSchema,
  GoogleCloudRunV2VpcAccessSchema,
  GoogleLongrunningListOperationsResponseSchema,
  GoogleLongrunningOperationSchema,
  GoogleRpcStatusSchema,
} from '../../components/schemas'
import { V2Model } from './model'

export const v2 = new Elysia()
  .model({
    GoogleCloudRunV2BinaryAuthorization: GoogleCloudRunV2BinaryAuthorizationSchema,
    GoogleCloudRunV2CloudSqlInstance: GoogleCloudRunV2CloudSqlInstanceSchema,
    GoogleCloudRunV2Condition: GoogleCloudRunV2ConditionSchema,
    GoogleCloudRunV2Container: GoogleCloudRunV2ContainerSchema,
    GoogleCloudRunV2ContainerPort: GoogleCloudRunV2ContainerPortSchema,
    GoogleCloudRunV2EmptyDirVolumeSource: GoogleCloudRunV2EmptyDirVolumeSourceSchema,
    GoogleCloudRunV2EnvVar: GoogleCloudRunV2EnvVarSchema,
    GoogleCloudRunV2EnvVarSource: GoogleCloudRunV2EnvVarSourceSchema,
    GoogleCloudRunV2Execution: GoogleCloudRunV2ExecutionSchema,
    GoogleCloudRunV2ExecutionReference: GoogleCloudRunV2ExecutionReferenceSchema,
    GoogleCloudRunV2ExecutionTemplate: GoogleCloudRunV2ExecutionTemplateSchema,
    GoogleCloudRunV2GCSVolumeSource: GoogleCloudRunV2GCSVolumeSourceSchema,
    GoogleCloudRunV2GRPCAction: GoogleCloudRunV2GRPCActionSchema,
    GoogleCloudRunV2HTTPGetAction: GoogleCloudRunV2HTTPGetActionSchema,
    GoogleCloudRunV2HTTPHeader: GoogleCloudRunV2HTTPHeaderSchema,
    GoogleCloudRunV2Job: GoogleCloudRunV2JobSchema,
    GoogleCloudRunV2ListExecutionsResponse: GoogleCloudRunV2ListExecutionsResponseSchema,
    GoogleCloudRunV2ListJobsResponse: GoogleCloudRunV2ListJobsResponseSchema,
    GoogleCloudRunV2ListRevisionsResponse: GoogleCloudRunV2ListRevisionsResponseSchema,
    GoogleCloudRunV2ListServicesResponse: GoogleCloudRunV2ListServicesResponseSchema,
    GoogleCloudRunV2ListTasksResponse: GoogleCloudRunV2ListTasksResponseSchema,
    GoogleCloudRunV2NFSVolumeSource: GoogleCloudRunV2NFSVolumeSourceSchema,
    GoogleCloudRunV2NetworkInterface: GoogleCloudRunV2NetworkInterfaceSchema,
    GoogleCloudRunV2Probe: GoogleCloudRunV2ProbeSchema,
    GoogleCloudRunV2ResourceRequirements: GoogleCloudRunV2ResourceRequirementsSchema,
    GoogleCloudRunV2Revision: GoogleCloudRunV2RevisionSchema,
    GoogleCloudRunV2RevisionScaling: GoogleCloudRunV2RevisionScalingSchema,
    GoogleCloudRunV2RevisionScalingStatus: GoogleCloudRunV2RevisionScalingStatusSchema,
    GoogleCloudRunV2RevisionTemplate: GoogleCloudRunV2RevisionTemplateSchema,
    GoogleCloudRunV2SecretKeySelector: GoogleCloudRunV2SecretKeySelectorSchema,
    GoogleCloudRunV2SecretVolumeSource: GoogleCloudRunV2SecretVolumeSourceSchema,
    GoogleCloudRunV2Service: GoogleCloudRunV2ServiceSchema,
    GoogleCloudRunV2ServiceScaling: GoogleCloudRunV2ServiceScalingSchema,
    GoogleCloudRunV2TCPSocketAction: GoogleCloudRunV2TCPSocketActionSchema,
    GoogleCloudRunV2Task: GoogleCloudRunV2TaskSchema,
    GoogleCloudRunV2TaskAttemptResult: GoogleCloudRunV2TaskAttemptResultSchema,
    GoogleCloudRunV2TaskTemplate: GoogleCloudRunV2TaskTemplateSchema,
    GoogleCloudRunV2TrafficTarget: GoogleCloudRunV2TrafficTargetSchema,
    GoogleCloudRunV2TrafficTargetStatus: GoogleCloudRunV2TrafficTargetStatusSchema,
    GoogleCloudRunV2VersionToPath: GoogleCloudRunV2VersionToPathSchema,
    GoogleCloudRunV2Volume: GoogleCloudRunV2VolumeSchema,
    GoogleCloudRunV2VolumeMount: GoogleCloudRunV2VolumeMountSchema,
    GoogleCloudRunV2VpcAccess: GoogleCloudRunV2VpcAccessSchema,
    GoogleLongrunningListOperationsResponse: GoogleLongrunningListOperationsResponseSchema,
    GoogleLongrunningOperation: GoogleLongrunningOperationSchema,
    GoogleRpcStatus: GoogleRpcStatusSchema,
  })
  .get('/v2/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.runProjectsLocationsServicesRevisionsGetParams,
    query: V2Model.runProjectsLocationsServicesRevisionsGetQuery,
    response: { 200: 'GoogleCloudRunV2Revision' },
    detail: {
      tags: ['projects'],
      description: 'Gets information about a Revision.',
      operationId: 'run.projects.locations.services.revisions.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .delete('/v2/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.runProjectsLocationsServicesRevisionsDeleteParams,
    query: V2Model.runProjectsLocationsServicesRevisionsDeleteQuery,
    response: { 200: 'GoogleLongrunningOperation' },
    detail: {
      tags: ['projects'],
      description: 'Deletes a Revision.',
      operationId: 'run.projects.locations.services.revisions.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .patch('/v2/:parent', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.runProjectsLocationsServicesPatchParams,
    query: V2Model.runProjectsLocationsServicesPatchQuery,
    body: 'GoogleCloudRunV2Service',
    response: { 200: 'GoogleLongrunningOperation' },
    detail: {
      tags: ['projects'],
      description: 'Updates a Service.',
      operationId: 'run.projects.locations.services.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v2/:parent/operations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.runProjectsLocationsOperationsListParams,
    query: V2Model.runProjectsLocationsOperationsListQuery,
    response: { 200: 'GoogleLongrunningListOperationsResponse' },
    detail: {
      tags: ['projects'],
      description:
        "Lists operations that match the specified filter in the request. If the server doesn't support this method, it returns `UNIMPLEMENTED`.",
      operationId: 'run.projects.locations.operations.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v2/:parent/executions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.runProjectsLocationsJobsExecutionsListParams,
    query: V2Model.runProjectsLocationsJobsExecutionsListQuery,
    response: { 200: 'GoogleCloudRunV2ListExecutionsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists Executions from a Job.',
      operationId: 'run.projects.locations.jobs.executions.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v2/:parent/jobs', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.runProjectsLocationsJobsListParams,
    query: V2Model.runProjectsLocationsJobsListQuery,
    response: { 200: 'GoogleCloudRunV2ListJobsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists Jobs.',
      operationId: 'run.projects.locations.jobs.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v2/:parent/jobs', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.runProjectsLocationsJobsCreateParams,
    query: V2Model.runProjectsLocationsJobsCreateQuery,
    body: 'GoogleCloudRunV2Job',
    response: { 200: 'GoogleLongrunningOperation' },
    detail: {
      tags: ['projects'],
      description: 'Creates a Job.',
      operationId: 'run.projects.locations.jobs.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v2/:parent/revisions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.runProjectsLocationsServicesRevisionsListParams,
    query: V2Model.runProjectsLocationsServicesRevisionsListQuery,
    response: { 200: 'GoogleCloudRunV2ListRevisionsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists Revisions from a given Service, or from a given location.',
      operationId: 'run.projects.locations.services.revisions.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v2/:parent/services', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.runProjectsLocationsServicesListParams,
    query: V2Model.runProjectsLocationsServicesListQuery,
    response: { 200: 'GoogleCloudRunV2ListServicesResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists Services.',
      operationId: 'run.projects.locations.services.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v2/:parent/services', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.runProjectsLocationsServicesCreateParams,
    query: V2Model.runProjectsLocationsServicesCreateQuery,
    body: 'GoogleCloudRunV2Service',
    response: { 200: 'GoogleLongrunningOperation' },
    detail: {
      tags: ['projects'],
      description: 'Creates a new Service in a given project and location.',
      operationId: 'run.projects.locations.services.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v2/:parent/tasks', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.runProjectsLocationsJobsExecutionsTasksListParams,
    query: V2Model.runProjectsLocationsJobsExecutionsTasksListQuery,
    response: { 200: 'GoogleCloudRunV2ListTasksResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists Tasks from an Execution of a Job.',
      operationId: 'run.projects.locations.jobs.executions.tasks.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
