import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DeleteClusterResponseSchema)),
          },
        },
      },
      '480': {
        description: 'ServerException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ServerExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'ClientException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ClientExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'InvalidParameterException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidParameterExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'ClusterNotFoundException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ClusterNotFoundExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'ClusterContainsContainerInstancesException',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(ClusterContainsContainerInstancesExceptionSchema),
            ),
          },
        },
      },
      '485': {
        description: 'ClusterContainsServicesException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ClusterContainsServicesExceptionSchema)),
          },
        },
      },
      '486': {
        description: 'ClusterContainsTasksException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ClusterContainsTasksExceptionSchema)),
          },
        },
      },
      '487': {
        description: 'UpdateInProgressException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(UpdateInProgressExceptionSchema)),
          },
        },
      },
    },
  }),
  validator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        'x-amz-content-sha256': Schema.optionalKey(Schema.String),
        'x-amz-date': Schema.optionalKey(Schema.String),
        'x-amz-algorithm': Schema.optionalKey(Schema.String),
        'x-amz-credential': Schema.optionalKey(Schema.String),
        'x-amz-security-token': Schema.optionalKey(Schema.String),
        'x-amz-signature': Schema.optionalKey(Schema.String),
        'x-amz-signedheaders': Schema.optionalKey(Schema.String),
        'x-amz-target': Schema.Literal('AmazonEC2ContainerServiceV20141113.DeleteCluster'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(DeleteClusterRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
