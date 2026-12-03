import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
          'application/json': { schema: resolver(toStandardSchemaV1(DeleteClusterResponseSchema)) },
        },
      },
      '480': {
        description: 'ServerException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ServerExceptionSchema)) },
        },
      },
      '481': {
        description: 'ClientException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ClientExceptionSchema)) },
        },
      },
      '482': {
        description: 'InvalidParameterException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidParameterExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'ClusterNotFoundException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ClusterNotFoundExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'ClusterContainsContainerInstancesException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ClusterContainsContainerInstancesExceptionSchema)),
          },
        },
      },
      '485': {
        description: 'ClusterContainsServicesException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ClusterContainsServicesExceptionSchema)),
          },
        },
      },
      '486': {
        description: 'ClusterContainsTasksException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ClusterContainsTasksExceptionSchema)),
          },
        },
      },
      '487': {
        description: 'UpdateInProgressException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(UpdateInProgressExceptionSchema)),
          },
        },
      },
    },
  }),
  validator(
    'header',
    toStandardSchemaV1(
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
        'x-amz-target': Type.Literal('AmazonEC2ContainerServiceV20141113.DeleteCluster'),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(DeleteClusterRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
