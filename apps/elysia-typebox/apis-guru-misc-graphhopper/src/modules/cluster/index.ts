import { Elysia, t } from 'elysia'
import {
  BadRequestSchema,
  ClusterSchema,
  ClusterConfigurationSchema,
  ClusterConfigurationClusteringSchema,
  ClusterConfigurationRoutingSchema,
  ClusterCustomerSchema,
  ClusterCustomerAddressSchema,
  ClusterRequestSchema,
  ClusterResponseSchema,
  ErrorMessageSchema,
  InternalErrorMessageSchema,
  JobIdSchema,
} from '../../components/schemas'
import { ClusterModel } from './model'

export const cluster = new Elysia()
  .model({
    BadRequest: BadRequestSchema,
    Cluster: ClusterSchema,
    ClusterConfiguration: ClusterConfigurationSchema,
    ClusterConfigurationClustering: ClusterConfigurationClusteringSchema,
    ClusterConfigurationRouting: ClusterConfigurationRoutingSchema,
    ClusterCustomer: ClusterCustomerSchema,
    ClusterCustomerAddress: ClusterCustomerAddressSchema,
    ClusterRequest: ClusterRequestSchema,
    ClusterResponse: ClusterResponseSchema,
    ErrorMessage: ErrorMessageSchema,
    InternalErrorMessage: InternalErrorMessageSchema,
    JobId: JobIdSchema,
  })
  .post('/cluster', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ClusterRequest',
    response: { 200: 'ClusterResponse', 400: 'BadRequest', 500: 'InternalErrorMessage' },
    detail: {
      tags: ['Cluster API'],
      summary: 'POST Cluster Endpoint',
      description:
        '\nThe Cluster endpoint is used with a POST request towards\n`https://graphhopper.com/api/1/cluster?key=<your_key>`. The solution will be provided in the JSON response.\nPlease note that for problems that take longer than 10 seconds a bad request error is returned.\nIn this case please use the asynchronous [Batch Cluster Endpoint](#operation/asyncClusteringProblem) instead.\n',
      operationId: 'solveClusteringProblem',
    },
  })
  .post('/cluster/calculate', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ClusterRequest',
    response: { 200: 'JobId', 400: 'BadRequest', 500: 'InternalErrorMessage' },
    detail: {
      tags: ['Cluster API'],
      summary: 'Batch Cluster Endpoint',
      description:
        '\nPrefer the [synchronous endpoint](#operation/solveClusteringProblem) and use this Batch Cluster endpoint for\nlong running problems only. The work flow is asynchronous:\n\n- send a POST request towards `https://graphhopper.com/api/1/cluster/calculate?key=<your_key>` and fetch the job_id.\n- poll the solution every 500ms until it gives `status=finished`. Do this with a GET request\n  towards `https://graphhopper.com/api/1/cluster/solution/<job_id>?key=<your_key>`.\n',
      operationId: 'asyncClusteringProblem',
    },
  })
  .get('/cluster/solution/:jobId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ClusterModel.getClusterSolutionParams,
    response: {
      200: 'ClusterResponse',
      400: 'BadRequest',
      404: ClusterModel.getClusterSolutionResponse404,
      500: t.Void(),
    },
    detail: {
      tags: ['Cluster API'],
      summary: 'GET Batch Solution Endpoint',
      description:
        'This endpoint returns the solution of the clustering problems submitted to the [Batch Cluster endpoint](#operation/asyncClusteringProblem).\nYou can fetch it with the job_id, you have been sent.\n',
      operationId: 'getClusterSolution',
    },
  })
