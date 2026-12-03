import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ServerExceptionSchema,
  ClientExceptionSchema,
  InvalidParameterExceptionSchema,
  UpdateInProgressExceptionSchema,
  ClusterNotFoundExceptionSchema,
  DeleteClusterResponseSchema,
  DeleteClusterRequestSchema,
  ClusterContainsContainerInstancesExceptionSchema,
  ClusterContainsServicesExceptionSchema,
  ClusterContainsTasksExceptionSchema,
} from '../components'

export const xAmzTargetAmazonEc2ContainerServiceV20141113DeleteClusterHandler = new Hono().post(
  '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.DeleteCluster',
  describeRoute({
    operationId: 'DeleteCluster',
    description:
      "<p>Deletes the specified cluster. The cluster transitions to the <code>INACTIVE</code> state. Clusters with an <code>INACTIVE</code> status might remain discoverable in your account for a period of time. However, this behavior is subject to change in the future. We don't recommend that you rely on <code>INACTIVE</code> clusters persisting.</p> <p>You must deregister all container instances from this cluster before you may delete it. You can list the container instances in a cluster with <a>ListContainerInstances</a> and deregister them with <a>DeregisterContainerInstance</a>.</p>",
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DeleteClusterResponseSchema) } },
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
        description: 'ClusterContainsContainerInstancesException',
        content: {
          'application/json': {
            schema: resolver(ClusterContainsContainerInstancesExceptionSchema),
          },
        },
      },
      '485': {
        description: 'ClusterContainsServicesException',
        content: {
          'application/json': { schema: resolver(ClusterContainsServicesExceptionSchema) },
        },
      },
      '486': {
        description: 'ClusterContainsTasksException',
        content: { 'application/json': { schema: resolver(ClusterContainsTasksExceptionSchema) } },
      },
      '487': {
        description: 'UpdateInProgressException',
        content: { 'application/json': { schema: resolver(UpdateInProgressExceptionSchema) } },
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
      'x-amz-target': z.literal('AmazonEC2ContainerServiceV20141113.DeleteCluster'),
    }),
  ),
  validator('json', DeleteClusterRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
