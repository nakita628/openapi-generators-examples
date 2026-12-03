import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ServerExceptionSchema,
  ClientExceptionSchema,
  InvalidParameterExceptionSchema,
  NamespaceNotFoundExceptionSchema,
  ClusterNotFoundExceptionSchema,
  UnsupportedFeatureExceptionSchema,
  PlatformUnknownExceptionSchema,
  PlatformTaskDefinitionIncompatibilityExceptionSchema,
  AccessDeniedExceptionSchema,
  CreateTaskSetResponseSchema,
  CreateTaskSetRequestSchema,
  ServiceNotFoundExceptionSchema,
  ServiceNotActiveExceptionSchema,
} from '../components'

export const xAmzTargetAmazonEc2ContainerServiceV20141113CreateTaskSetHandler = new Hono().post(
  '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.CreateTaskSet',
  describeRoute({
    operationId: 'CreateTaskSet',
    description:
      'Create a task set in the specified cluster and service. This is used when a service uses the <code>EXTERNAL</code> deployment controller type. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/deployment-types.html">Amazon ECS deployment types</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(CreateTaskSetResponseSchema)),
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
        description: 'PlatformUnknownException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(PlatformUnknownExceptionSchema)),
          },
        },
      },
      '486': {
        description: 'PlatformTaskDefinitionIncompatibilityException',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(PlatformTaskDefinitionIncompatibilityExceptionSchema),
            ),
          },
        },
      },
      '487': {
        description: 'AccessDeniedException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(AccessDeniedExceptionSchema)),
          },
        },
      },
      '488': {
        description: 'ServiceNotFoundException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ServiceNotFoundExceptionSchema)),
          },
        },
      },
      '489': {
        description: 'ServiceNotActiveException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ServiceNotActiveExceptionSchema)),
          },
        },
      },
      '490': {
        description: 'NamespaceNotFoundException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(NamespaceNotFoundExceptionSchema)),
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
        'x-amz-target': Schema.Literal('AmazonEC2ContainerServiceV20141113.CreateTaskSet'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(CreateTaskSetRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
