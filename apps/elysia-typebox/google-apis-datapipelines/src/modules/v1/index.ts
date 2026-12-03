import { Elysia } from 'elysia'
import {
  GoogleCloudDatapipelinesV1DataflowJobDetailsSchema,
  GoogleCloudDatapipelinesV1FlexTemplateRuntimeEnvironmentSchema,
  GoogleCloudDatapipelinesV1JobSchema,
  GoogleCloudDatapipelinesV1LaunchFlexTemplateParameterSchema,
  GoogleCloudDatapipelinesV1LaunchFlexTemplateRequestSchema,
  GoogleCloudDatapipelinesV1LaunchTemplateParametersSchema,
  GoogleCloudDatapipelinesV1LaunchTemplateRequestSchema,
  GoogleCloudDatapipelinesV1ListJobsResponseSchema,
  GoogleCloudDatapipelinesV1ListPipelinesResponseSchema,
  GoogleCloudDatapipelinesV1PipelineSchema,
  GoogleCloudDatapipelinesV1RuntimeEnvironmentSchema,
  GoogleCloudDatapipelinesV1ScheduleSpecSchema,
  GoogleCloudDatapipelinesV1SdkVersionSchema,
  GoogleCloudDatapipelinesV1WorkloadSchema,
  GoogleProtobufEmptySchema,
  GoogleRpcStatusSchema,
} from '../../components/schemas'
import { V1Model } from './model'

export const v1 = new Elysia()
  .model({
    GoogleCloudDatapipelinesV1DataflowJobDetails:
      GoogleCloudDatapipelinesV1DataflowJobDetailsSchema,
    GoogleCloudDatapipelinesV1FlexTemplateRuntimeEnvironment:
      GoogleCloudDatapipelinesV1FlexTemplateRuntimeEnvironmentSchema,
    GoogleCloudDatapipelinesV1Job: GoogleCloudDatapipelinesV1JobSchema,
    GoogleCloudDatapipelinesV1LaunchFlexTemplateParameter:
      GoogleCloudDatapipelinesV1LaunchFlexTemplateParameterSchema,
    GoogleCloudDatapipelinesV1LaunchFlexTemplateRequest:
      GoogleCloudDatapipelinesV1LaunchFlexTemplateRequestSchema,
    GoogleCloudDatapipelinesV1LaunchTemplateParameters:
      GoogleCloudDatapipelinesV1LaunchTemplateParametersSchema,
    GoogleCloudDatapipelinesV1LaunchTemplateRequest:
      GoogleCloudDatapipelinesV1LaunchTemplateRequestSchema,
    GoogleCloudDatapipelinesV1ListJobsResponse: GoogleCloudDatapipelinesV1ListJobsResponseSchema,
    GoogleCloudDatapipelinesV1ListPipelinesResponse:
      GoogleCloudDatapipelinesV1ListPipelinesResponseSchema,
    GoogleCloudDatapipelinesV1Pipeline: GoogleCloudDatapipelinesV1PipelineSchema,
    GoogleCloudDatapipelinesV1RuntimeEnvironment:
      GoogleCloudDatapipelinesV1RuntimeEnvironmentSchema,
    GoogleCloudDatapipelinesV1ScheduleSpec: GoogleCloudDatapipelinesV1ScheduleSpecSchema,
    GoogleCloudDatapipelinesV1SdkVersion: GoogleCloudDatapipelinesV1SdkVersionSchema,
    GoogleCloudDatapipelinesV1Workload: GoogleCloudDatapipelinesV1WorkloadSchema,
    GoogleProtobufEmpty: GoogleProtobufEmptySchema,
    GoogleRpcStatus: GoogleRpcStatusSchema,
  })
  .get('/v1/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.datapipelinesProjectsLocationsPipelinesGetParams,
    query: V1Model.datapipelinesProjectsLocationsPipelinesGetQuery,
    response: { 200: 'GoogleCloudDatapipelinesV1Pipeline' },
    detail: {
      tags: ['projects'],
      description:
        'Looks up a single pipeline. Returns a "NOT_FOUND" error if no such pipeline exists. Returns a "FORBIDDEN" error if the caller doesn\'t have permission to access it.',
      operationId: 'datapipelines.projects.locations.pipelines.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .delete('/v1/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.datapipelinesProjectsLocationsPipelinesDeleteParams,
    query: V1Model.datapipelinesProjectsLocationsPipelinesDeleteQuery,
    response: { 200: 'GoogleProtobufEmpty' },
    detail: {
      tags: ['projects'],
      description:
        'Deletes a pipeline. If a scheduler job is attached to the pipeline, it will be deleted.',
      operationId: 'datapipelines.projects.locations.pipelines.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .patch('/v1/:parent', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.datapipelinesProjectsLocationsPipelinesPatchParams,
    query: V1Model.datapipelinesProjectsLocationsPipelinesPatchQuery,
    body: 'GoogleCloudDatapipelinesV1Pipeline',
    response: { 200: 'GoogleCloudDatapipelinesV1Pipeline' },
    detail: {
      tags: ['projects'],
      description:
        "Updates a pipeline. If successful, the updated Pipeline is returned. Returns `NOT_FOUND` if the pipeline doesn't exist. If UpdatePipeline does not return successfully, you can retry the UpdatePipeline request until you receive a successful response.",
      operationId: 'datapipelines.projects.locations.pipelines.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:parent/jobs', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.datapipelinesProjectsLocationsPipelinesJobsListParams,
    query: V1Model.datapipelinesProjectsLocationsPipelinesJobsListQuery,
    response: { 200: 'GoogleCloudDatapipelinesV1ListJobsResponse' },
    detail: {
      tags: ['projects'],
      description:
        'Lists jobs for a given pipeline. Throws a "FORBIDDEN" error if the caller doesn\'t have permission to access it.',
      operationId: 'datapipelines.projects.locations.pipelines.jobs.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:parent/pipelines', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.datapipelinesProjectsLocationsPipelinesListParams,
    query: V1Model.datapipelinesProjectsLocationsPipelinesListQuery,
    response: { 200: 'GoogleCloudDatapipelinesV1ListPipelinesResponse' },
    detail: {
      tags: ['projects'],
      description:
        'Lists pipelines. Returns a "FORBIDDEN" error if the caller doesn\'t have permission to access it.',
      operationId: 'datapipelines.projects.locations.pipelines.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1/:parent/pipelines', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.datapipelinesProjectsLocationsPipelinesCreateParams,
    query: V1Model.datapipelinesProjectsLocationsPipelinesCreateQuery,
    body: 'GoogleCloudDatapipelinesV1Pipeline',
    response: { 200: 'GoogleCloudDatapipelinesV1Pipeline' },
    detail: {
      tags: ['projects'],
      description:
        'Creates a pipeline. For a batch pipeline, you can pass scheduler information. Data Pipelines uses the scheduler information to create an internal scheduler that runs jobs periodically. If the internal scheduler is not configured, you can use RunPipeline to run jobs.',
      operationId: 'datapipelines.projects.locations.pipelines.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
