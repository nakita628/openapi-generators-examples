import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
  UpdateTaskSetResponseSchema,
  UpdateTaskSetRequestSchema,
} from '../components'

export const xAmzTargetAmazonEc2ContainerServiceV20141113UpdateTaskSetHandler = new Hono().post(
  '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.UpdateTaskSet',
  describeRoute({
    operationId: 'UpdateTaskSet',
    description:
      'Modifies a task set. This is used when a service uses the <code>EXTERNAL</code> deployment controller type. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/deployment-types.html">Amazon ECS Deployment Types</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(UpdateTaskSetResponseSchema)),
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
        description: 'UnsupportedFeatureException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(UnsupportedFeatureExceptionSchema)),
          },
        },
      },
      '485': {
        description: 'AccessDeniedException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(AccessDeniedExceptionSchema)),
          },
        },
      },
      '486': {
        description: 'ServiceNotFoundException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ServiceNotFoundExceptionSchema)),
          },
        },
      },
      '487': {
        description: 'ServiceNotActiveException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ServiceNotActiveExceptionSchema)),
          },
        },
      },
      '488': {
        description: 'TaskSetNotFoundException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(TaskSetNotFoundExceptionSchema)),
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
        'x-amz-target': Schema.Literal('AmazonEC2ContainerServiceV20141113.UpdateTaskSet'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(UpdateTaskSetRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
