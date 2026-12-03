import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ServerExceptionSchema,
  ClientExceptionSchema,
  InvalidParameterExceptionSchema,
  ClusterNotFoundExceptionSchema,
  UnsupportedFeatureExceptionSchema,
  AccessDeniedExceptionSchema,
  ServiceNotFoundExceptionSchema,
  ServiceNotActiveExceptionSchema,
  TaskSetNotFoundExceptionSchema,
  UpdateServicePrimaryTaskSetResponseSchema,
  UpdateServicePrimaryTaskSetRequestSchema,
} from '../components'

export const xAmzTargetAmazonEc2ContainerServiceV20141113UpdateServicePrimaryTaskSetHandler =
  new Hono().post(
    '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.UpdateServicePrimaryTaskSet',
    describeRoute({
      operationId: 'UpdateServicePrimaryTaskSet',
      description:
        'Modifies which task set in a service is the primary task set. Any parameters that are updated on the primary task set in a service will transition to the service. This is used when a service uses the <code>EXTERNAL</code> deployment controller type. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/deployment-types.html">Amazon ECS Deployment Types</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(UpdateServicePrimaryTaskSetResponseSchema) },
          },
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
          description: 'UnsupportedFeatureException',
          content: { 'application/json': { schema: resolver(UnsupportedFeatureExceptionSchema) } },
        },
        '485': {
          description: 'ServiceNotFoundException',
          content: { 'application/json': { schema: resolver(ServiceNotFoundExceptionSchema) } },
        },
        '486': {
          description: 'ServiceNotActiveException',
          content: { 'application/json': { schema: resolver(ServiceNotActiveExceptionSchema) } },
        },
        '487': {
          description: 'TaskSetNotFoundException',
          content: { 'application/json': { schema: resolver(TaskSetNotFoundExceptionSchema) } },
        },
        '488': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
      },
    }),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
        'x-amz-target': z.literal('AmazonEC2ContainerServiceV20141113.UpdateServicePrimaryTaskSet'),
      }),
    ),
    validator('json', UpdateServicePrimaryTaskSetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
