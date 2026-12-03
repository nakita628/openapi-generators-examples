import { Elysia } from 'elysia'
import { PipelineValuesSchema } from '../../components/schemas'
import { PipelineModel } from './model'

export const pipeline = new Elysia()
  .model({ PipelineValues: PipelineValuesSchema })
  .get('/pipeline', ({ query }) => { throw new Error('Not implemented') }, {
    query: PipelineModel.listPipelinesQuery,
    response: {
      200: PipelineModel.listPipelinesResponse200,
      default: PipelineModel.listPipelinesResponsedefault,
    },
    detail: {
      tags: ['Pipeline'],
      summary: 'Get a list of pipelines',
      description:
        'Returns all pipelines for the most recently built projects (max 250) you follow in an organization.',
      operationId: 'listPipelines',
    },
  })
  .post('/pipeline/continue', ({ body }) => { throw new Error('Not implemented') }, {
    body: PipelineModel.continuePipelineBody,
    response: {
      200: PipelineModel.continuePipelineResponse200,
      default: PipelineModel.continuePipelineResponsedefault,
    },
    detail: {
      tags: ['Pipeline'],
      summary: 'Continue a pipeline',
      description:
        'Continue a pipeline from the setup phase. For information on using pipeline parameters with dynamic configuration, see the [Pipeline values and parameters](https://circleci.com/docs/pipeline-variables/#pipeline-parameters-and-dynamic-configuration) docs.',
      operationId: 'continuePipeline',
    },
  })
  .get('/pipeline/:pipeline-id', ({ params }) => { throw new Error('Not implemented') }, {
    params: PipelineModel.getPipelineByIdParams,
    response: {
      200: PipelineModel.getPipelineByIdResponse200,
      default: PipelineModel.getPipelineByIdResponsedefault,
    },
    detail: {
      tags: ['Pipeline'],
      summary: 'Get a pipeline by ID',
      description: 'Returns a pipeline by the pipeline ID.',
      operationId: 'getPipelineById',
    },
  })
  .get('/pipeline/:pipeline-id/config', ({ params }) => { throw new Error('Not implemented') }, {
    params: PipelineModel.getPipelineConfigByIdParams,
    response: {
      200: PipelineModel.getPipelineConfigByIdResponse200,
      default: PipelineModel.getPipelineConfigByIdResponsedefault,
    },
    detail: {
      tags: ['Pipeline'],
      summary: "Get a pipeline's configuration",
      description: "Returns a pipeline's configuration by ID.",
      operationId: 'getPipelineConfigById',
    },
  })
  .get('/pipeline/:pipeline-id/workflow', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: PipelineModel.listWorkflowsByPipelineIdParams,
    query: PipelineModel.listWorkflowsByPipelineIdQuery,
    response: {
      200: PipelineModel.listWorkflowsByPipelineIdResponse200,
      default: PipelineModel.listWorkflowsByPipelineIdResponsedefault,
    },
    detail: {
      tags: ['Pipeline'],
      summary: "Get a pipeline's workflows",
      description: 'Returns a paginated list of workflows by pipeline ID.',
      operationId: 'listWorkflowsByPipelineId',
    },
  })
  .get('/pipeline/:pipeline_id/values', ({ params }) => { throw new Error('Not implemented') }, {
    params: PipelineModel.getPipelineValuesByIdParams,
    response: {
      200: 'PipelineValues',
      400: PipelineModel.getPipelineValuesByIdResponse400,
      401: PipelineModel.getPipelineValuesByIdResponse401,
      404: PipelineModel.getPipelineValuesByIdResponse404,
      500: PipelineModel.getPipelineValuesByIdResponse500,
    },
    detail: {
      tags: ['Pipeline'],
      summary: 'Get pipeline values for a pipeline',
      description:
        'Returns a map of pipeline values by pipeline ID. For more information see the [pipeline values reference page](https://circleci.com/docs/variables/#pipeline-values).',
      operationId: 'getPipelineValuesById',
    },
  })
