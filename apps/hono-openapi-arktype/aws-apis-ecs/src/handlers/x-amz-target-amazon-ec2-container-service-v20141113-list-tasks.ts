import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ServerExceptionSchema,
  ClientExceptionSchema,
  InvalidParameterExceptionSchema,
  ClusterNotFoundExceptionSchema,
  ServiceNotFoundExceptionSchema,
  ListTasksResponseSchema,
  ListTasksRequestSchema,
} from '../components'

export const xAmzTargetAmazonEc2ContainerServiceV20141113ListTasksHandler = new Hono().post(
  '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.ListTasks',
  describeRoute({
    operationId: 'ListTasks',
    description:
      '<p>Returns a list of tasks. You can filter the results by cluster, task definition family, container instance, launch type, what IAM principal started the task, or by the desired status of the task.</p> <p>Recently stopped tasks might appear in the returned results. </p>',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListTasksResponseSchema) } },
      },
      '480': {
        description: 'ServerException',
        content: { 'application/json': { schema: resolver(ServerExceptionSchema) } },
      },
      '481': {
        description: 'ClientException',
        content: { 'application/json': { schema: resolver(ClientExceptionSchema) } },
      },
      '482': {
        description: 'InvalidParameterException',
        content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
      },
      '483': {
        description: 'ClusterNotFoundException',
        content: { 'application/json': { schema: resolver(ClusterNotFoundExceptionSchema) } },
      },
      '484': {
        description: 'ServiceNotFoundException',
        content: { 'application/json': { schema: resolver(ServiceNotFoundExceptionSchema) } },
      },
    },
  }),
  validator('query', type({ 'maxResults?': 'string', 'nextToken?': 'string' })),
  validator(
    'header',
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonEC2ContainerServiceV20141113.ListTasks'",
    }),
  ),
  validator('json', ListTasksRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
