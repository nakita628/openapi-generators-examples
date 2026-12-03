import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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
          'application/json': { schema: resolver(toStandardSchemaV1(CreateTaskSetResponseSchema)) },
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
        description: 'UnsupportedFeatureException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(UnsupportedFeatureExceptionSchema)),
          },
        },
      },
      '485': {
        description: 'PlatformUnknownException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(PlatformUnknownExceptionSchema)),
          },
        },
      },
      '486': {
        description: 'PlatformTaskDefinitionIncompatibilityException',
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(PlatformTaskDefinitionIncompatibilityExceptionSchema),
            ),
          },
        },
      },
      '487': {
        description: 'AccessDeniedException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)) },
        },
      },
      '488': {
        description: 'ServiceNotFoundException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ServiceNotFoundExceptionSchema)),
          },
        },
      },
      '489': {
        description: 'ServiceNotActiveException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ServiceNotActiveExceptionSchema)),
          },
        },
      },
      '490': {
        description: 'NamespaceNotFoundException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(NamespaceNotFoundExceptionSchema)),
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
        'x-amz-target': Type.Literal('AmazonEC2ContainerServiceV20141113.CreateTaskSet'),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(CreateTaskSetRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
